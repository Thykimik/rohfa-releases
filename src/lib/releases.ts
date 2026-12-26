import { marked } from 'marked'
import translations from '../data/changelog-fr.json'

const REPO = 'Thykimik/rohfa-releases'
export const RELEASES_URL = `https://github.com/${REPO}/releases`

export interface Release {
  version: string
  date: string
  url: string
  /** Rendered notes per language; the source notes are English. */
  html: { fr: string; en: string }
  installerUrl: string | null
}

interface ApiRelease {
  tag_name: string
  html_url: string
  body: string | null
  draft: boolean
  prerelease: boolean
  published_at: string
  assets: { name: string; browser_download_url: string; size: number }[]
}

/**
 * Release notes start with a "## [x.y.z](compare-url) (date)" heading (the page renders its own) and
 * cite each commit/issue of the private app repo, whose links would 404 for visitors.
 */
const cleanNotes = (body: string) =>
  body
    .replace(/\r\n/g, '\n')
    .replace(/^\s*#{1,3}\s.*\n+/, '')
    .replace(/ \(\[[^\]]*\]\(https:\/\/github\.com\/Thykimik\/rohfa-app\/[^)]*\)\)/g, '')

/** GitHub-style "#12" references in older notes are auto-linked to the private app repo. */
const unlinkPrivateRepo = (html: string) =>
  html.replace(/<a href="https:\/\/github\.com\/Thykimik\/rohfa-app\/[^"]*">([^<]*)<\/a>/g, '$1')

/** Release notes are English; bullets listed in src/data/changelog-fr.json get their French text, others stay English. */
function toFrench(markdown: string, version: string): string {
  const dict = translations as Record<string, string>
  return markdown.replace(/^(\* )(.+)$/gm, (line, bullet: string, text: string) => {
    const fr = dict[text.trim()]
    if (!fr) console.warn(`[changelog] ${version}: no French translation for "${text.trim()}"`)
    return fr ? bullet + fr : line
  })
}

const render = (markdown: string) => unlinkPrivateRepo(marked.parse(markdown, { async: false }))

/** Where the download buttons point: the latest installer, or the GitHub "latest release" page when release data is missing. */
export const downloadUrl = (release?: Release) => release?.installerUrl ?? `${RELEASES_URL}/latest`

/** Versions listed per page of the changelog. */
export const CHANGELOG_PAGE_SIZE = 10

let cache: Promise<Release[]> | undefined

/**
 * Every published release (no drafts, no pre-releases), fetched once at build time; an empty list
 * (offline, rate limit, any failing page) degrades to plain links to GitHub.
 */
export function getReleases(): Promise<Release[]> {
  cache ??= load()
  return cache
}

/** What the hero's trust line shows; null without release data, so the line is hidden rather than wrong. */
export interface ReleaseStats {
  latest: Release
  /** Number of published versions. */
  count: number
  /** Publication date of the oldest version, whatever order the API returned. */
  firstDate: string
}

export async function getReleaseStats(): Promise<ReleaseStats | null> {
  const releases = await getReleases()
  if (releases.length === 0) return null
  const byDate = (a: Release, b: Release) => Date.parse(a.date) - Date.parse(b.date)
  const sorted = [...releases].sort(byDate)
  return { latest: sorted[sorted.length - 1], count: releases.length, firstDate: sorted[0].date }
}

async function load(): Promise<Release[]> {
  const data = await fetchReleases()
  return data
    .filter((r) => !r.draft && !r.prerelease)
    .map((r) => {
      const notes = cleanNotes(r.body ?? '')
      const version = r.tag_name.replace(/^v/, '')
      // The fixed-name installer first (a stable link per release), then the versioned one of older releases.
      const installer =
        r.assets.find((a) => a.name === 'Rohfa-Setup.exe') ?? r.assets.find((a) => a.name.endsWith('-setup.exe'))
      return {
        version,
        date: r.published_at,
        url: r.html_url,
        html: { fr: render(toFrench(notes, version)), en: render(notes) },
        installerUrl: installer?.browser_download_url ?? null,
      }
    })
}

/** Page size sent to the GitHub API (its maximum is 100); a page with fewer items than this is the last one. */
const PER_PAGE = 100
/** Safety bound on the loop: 50 pages is 5000 releases. */
const MAX_PAGES = 50

/**
 * Only the network call is allowed to fail softly; a bug in the mapping above should break the build.
 * Pages are read until one comes back incomplete. If any page fails the result is empty, never partial:
 * a partial list would give a wrong version count and a wrong first-release date.
 */
async function fetchReleases(): Promise<ApiRelease[]> {
  try {
    const token = process.env.GITHUB_TOKEN
    const all: ApiRelease[] = []
    for (let page = 1; page <= MAX_PAGES; page++) {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=${PER_PAGE}&page=${page}`, {
        headers: { Accept: 'application/vnd.github+json', ...(token && { Authorization: `Bearer ${token}` }) },
      })
      if (!res.ok) throw new Error(`GitHub API ${res.status} (page ${page})`)
      const batch = (await res.json()) as ApiRelease[]
      all.push(...batch)
      if (batch.length < PER_PAGE) return all
    }
    throw new Error(`more than ${MAX_PAGES} pages of releases`)
  } catch (err) {
    console.warn(`[releases] ${err instanceof Error ? err.message : err}: building without release data`)
    return []
  }
}
