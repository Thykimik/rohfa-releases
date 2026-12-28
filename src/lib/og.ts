/**
 * Share cards: the image social networks and chat apps show for a link to the site. One card per page
 * and language, drawn at build time by src/pages/og/[lang]/[page].png.ts from the dictionaries, and
 * pointed to by og:image in Base.astro.
 */
import { t, type Lang, type PageKey } from '../i18n'

/** The size Facebook, LinkedIn and X recommend for large link previews. */
export const OG_WIDTH = 1200
export const OG_HEIGHT = 630

/** Site path of the share card of a page. */
export const ogPath = (lang: Lang, page: PageKey) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/og/${lang}/${page}.png`

/** The large line of the card: the hero title on the home page, the page title elsewhere. */
export function ogTitle(lang: Lang, page: PageKey): string {
  const d = t(lang)
  const titles: Record<PageKey, string> = { home: d.hero.title, docs: d.docs.title, faq: d.faq.title, changelog: d.changelog.title, roadmap: d.roadmap.title }
  return titles[page]
}
