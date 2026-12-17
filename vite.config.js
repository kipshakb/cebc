import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { handleSubmission } from './api/_lib/submission.js'

const MAX_BODY_BYTES = 100_000

// Локальная замена api/submit.js. По умолчанию заявки никуда не уходят, только печатаются в консоль.
const apiMiddleware = (env) => ({
  name: 'api-middleware',
  configureServer(server) {
    server.middlewares.use('/api/submit', async (req, res) => {
      const send = (status, body) => {
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(body))
      }

      if (req.method !== 'POST') return send(405, { error: 'Method not allowed' })

      try {
        const chunks = []
        let size = 0
        for await (const chunk of req) {
          size += chunk.length
          if (size > MAX_BODY_BYTES) return send(413, { error: 'Payload too large' })
          chunks.push(chunk)
        }

        let input
        try {
          input = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        } catch {
          return send(400, { error: 'Invalid JSON' })
        }

        const { status, body } = await handleSubmission(input, env, {
          dryRun: env.FEISHU_SEND_IN_DEV !== 'true',
        })
        send(status, body)
      } catch (error) {
        console.error(error)
        send(500, { error: 'Internal Server Error' })
      }
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), apiMiddleware(loadEnv(mode, process.cwd(), 'FEISHU_'))],
}))
