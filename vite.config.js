import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const routes = ['/', '/about/', '/upcoming/', '/resonance-trio/']
const pages = new Map(routes.map((route) => [
  fileURLToPath(new URL(`.${route}index.html`, import.meta.url)),
  route,
]))

const headFile = fileURLToPath(new URL('./src/partials/head.html', import.meta.url))
const headerFile = fileURLToPath(new URL('./src/partials/header.html', import.meta.url))

function sharedLayout() {
  return {
    name: 'shared-layout',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { filename }) {
        const route = pages.get(filename)
        if (!route) return html

        const [head, header] = await Promise.all([
          readFile(headFile, 'utf8'),
          readFile(headerFile, 'utf8'),
        ])

        return html
          .replace('<!-- shared-head -->', () => head.trimEnd())
          .replace('<!-- shared-header -->', () => header.trimEnd().replace(
            `href="${route}" aria-current="false"`,
            `href="${route}" aria-current="page"`,
          ))
      },
    },
    handleHotUpdate({ file, server }) {
      if (file === headFile || file === headerFile) {
        server.ws.send({ type: 'full-reload', path: '*' })
        return []
      }
    },
  }
}

export default defineConfig({
  base: '/',
  appType: 'mpa',
  plugins: [sharedLayout(), react(), tailwindcss()],
  build: {
    rollupOptions: { input: [...pages.keys()] },
  },
})
