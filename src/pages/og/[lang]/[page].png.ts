/**
 * The share card of a page (see src/lib/og.ts): satori lays out the card and turns its text into SVG paths
 * with the Geist files of @fontsource/geist, then sharp rasterizes it to PNG. The paths are relative to the
 * project root, where `astro build` runs.
 */
import { readFile } from 'node:fs/promises'
import type { APIRoute, GetStaticPaths } from 'astro'
import satori from 'satori'
import sharp from 'sharp'
import { langs, pageKeys, t, type Lang, type PageKey } from '../../../i18n'
import { APP_REPO_PUBLIC } from '../../../lib/app'
import { OG_HEIGHT, OG_WIDTH, ogTitle } from '../../../lib/og'

interface Props { lang: Lang; page: PageKey }

export const getStaticPaths = (() =>
  langs.flatMap((lang) => pageKeys.map((page) => ({ params: { lang, page }, props: { lang, page } })))) satisfies GetStaticPaths

// Brand colors of src/styles/global.css.
const night = '#141446'
const brand = ['#5b63ec', '#14af9f', '#f04a5e']

const font = async (weight: 400 | 600 | 800) => ({
  name: 'Geist',
  weight,
  style: 'normal' as const,
  data: await readFile(`node_modules/@fontsource/geist/files/geist-latin-${weight}-normal.woff`),
})

type Node = { type: string; props: Record<string, unknown> }
const div = (style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } })

function card(lang: Lang, page: PageKey, logo: string): Node {
  const d = t(lang)
  const tagline = [APP_REPO_PUBLIC ? d.hero.eyebrowOpen : d.hero.eyebrow, ...d.visuals.chat.agents].join(' · ')
  const home = page === 'home'
  return div(
    { width: '100%', height: '100%', flexDirection: 'column', backgroundColor: night, color: 'white', fontFamily: 'Geist' },
    div({ height: 12 }, ...brand.map((color) => div({ flex: 1, backgroundColor: color }))),
    div(
      { flex: 1, flexDirection: 'column', justifyContent: 'space-between', padding: '60px 80px 68px' },
      div(
        { alignItems: 'center', gap: 22, fontSize: 50, fontWeight: 600, letterSpacing: -1 },
        // The monogram's midnight outline would vanish on the midnight background: it sits on a white tile.
        div({ padding: 10, borderRadius: 18, backgroundColor: 'white' }, { type: 'img', props: { src: logo, width: 60, height: 60 } }),
        'rohfa',
      ),
      div({ maxWidth: 1000, fontSize: home ? 76 : 104, fontWeight: 800, lineHeight: 1.04, letterSpacing: home ? -2.5 : -3.5 }, ogTitle(lang, page)),
      div({ fontSize: 30, color: 'rgba(255, 255, 255, 0.75)' }, tagline),
    ),
  )
}

export const GET: APIRoute<Props> = async ({ props: { lang, page } }) => {
  const fonts = await Promise.all([font(400), font(600), font(800)])
  const logo = `data:image/svg+xml;base64,${(await readFile('public/favicon.svg')).toString('base64')}`
  const svg = await satori(card(lang, page, logo), { width: OG_WIDTH, height: OG_HEIGHT, fonts })
  const png = await sharp(Buffer.from(svg)).png().toBuffer()
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
