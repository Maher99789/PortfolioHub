import { defineConfig, type Plugin } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// Vercel serves /admin by itself; the dev server needs the full file name.
const adminPage: Plugin = {
  name: 'admin-page',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (!/^\/admin\/?(\?|$)/.test(req.url ?? '')) return next()
      res.writeHead(302, { Location: '/admin/index.html' }).end()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte(), adminPage],
})
