// Prérendu au build : génère le HTML de chaque route pour que le contenu
// (texte, h1) soit présent avant l'exécution du JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')
const SITE = 'https://rafatns.vercel.app'

const { render, translations } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
)
const t = translations.fr
const template = await readFile(path.join(dist, 'index.html'), 'utf-8')

const routes = [
  { url: '/', file: 'index.html' },
  {
    url: '/accessibilite',
    file: 'accessibilite.html',
    title: `${t.accessibiliteTitle} · Rafael Antunes Oliveira`,
  },
  {
    url: '/mentions-legales',
    file: 'mentions-legales.html',
    title: `${t.mentionsLegalesTitle} · Rafael Antunes Oliveira`,
  },
]

function replaceOnce(html, search, replacement) {
  if (!html.includes(search)) throw new Error(`Motif introuvable : ${search}`)
  return html.replace(search, replacement)
}

for (const route of routes) {
  let html = replaceOnce(
    template,
    '<div id="root"></div>',
    `<div id="root">${render(route.url)}</div>`
  )

  if (route.url !== '/') {
    const pageUrl = `${SITE}${route.url}`
    html = html
      .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
      .replace(/(<meta property="og:title" content=")[^"]*/, `$1${route.title}`)
      .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${route.title}`)
      .replace(`<link rel="canonical" href="${SITE}/" />`, `<link rel="canonical" href="${pageUrl}" />`)
      .replace(`<meta property="og:url" content="${SITE}/" />`, `<meta property="og:url" content="${pageUrl}" />`)
  }

  await writeFile(path.join(dist, route.file), html)
  console.log(`prérendu : ${route.url} -> dist/${route.file}`)
}

await rm(serverDir, { recursive: true, force: true })
