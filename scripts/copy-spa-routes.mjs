import { copyFile, mkdir } from 'node:fs/promises'

const distUrl = new URL('../dist/', import.meta.url)
const indexUrl = new URL('index.html', distUrl)
const routes = ['kontakt', 'om-oss', 'personvern', 'privacy', 'brukervilkar']

await Promise.all(
  routes.map(async (route) => {
    const routeUrl = new URL(`${route}/`, distUrl)
    await mkdir(routeUrl, { recursive: true })
    await copyFile(indexUrl, new URL('index.html', routeUrl))
  }),
)

await copyFile(indexUrl, new URL('404.html', distUrl))
