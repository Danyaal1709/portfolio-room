import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command, mode }) => {
  const personalPreview = command === 'serve' && mode === 'personal'
  const localDirectory = new URL('../portfolio-room-local/', import.meta.url)
  const profile = personalPreview && JSON.parse(readFileSync(new URL('profile.json', localDirectory), 'utf8'))
  const cv = personalPreview ? readFileSync(new URL('cv.pdf', localDirectory)) : null

  return {
    plugins: [
      react(),
      ...(cv ? [{
        name: 'local-profile',
        configureServer(server: import('vite').ViteDevServer) {
          server.middlewares.use((request, response, next) => {
            const loopback = ['127.0.0.1', '::1', '::ffff:127.0.0.1']
            if (!loopback.some((address) => address === request.socket.remoteAddress)) {
              response.statusCode = 403
              response.end()
              return
            }
            if (request.url !== '/local-cv.pdf' || (request.method !== 'GET' && request.method !== 'HEAD')) return next()
            response.setHeader('content-type', 'application/pdf')
            response.setHeader('content-length', cv.length)
            response.setHeader('cache-control', 'no-store')
            response.end(request.method === 'HEAD' ? undefined : cv)
          })
        },
      }] : []),
    ],
    define: { __LOCAL_PROFILE__: profile ? JSON.stringify(profile) : 'undefined' },
    server: personalPreview ? { host: '127.0.0.1' } : undefined,
    build: { target: 'es2022', sourcemap: false },
    test: { environment: 'jsdom', setupFiles: './src/tests/setup.ts' },
  }
})
