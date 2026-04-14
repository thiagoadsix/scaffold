import express from 'express'
import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware'

const app = express()

const GATEWAY_PORT = 8080

const services: Record<string, { port: number }> = {
  '/health': { port: 3005 }
}

for (const [prefix, config] of Object.entries(services)) {
  const pathRewrite = { '^/': `${prefix}/` }

  app.use(
    prefix,
    createProxyMiddleware<express.Request>({
      target: `http://localhost:${config.port}`,
      changeOrigin: true,
      pathRewrite,
      on: {
        proxyReq: (proxyReq, req) => {
          console.log(
            `[${prefix.slice(1)}] ${req.method} ${req.originalUrl} -> localhost:${config.port}`
          )
          fixRequestBody(proxyReq, req)
        },
        proxyRes: (proxyRes, req) => {
          console.log(
            `[${prefix.slice(1)}] ${req.method} ${req.originalUrl} <- ${proxyRes.statusCode}`
          )
        },
        error: (err, req, res) => {
          console.error(`[${prefix.slice(1)}] Error:`, err.message)
          if (res && 'writeHead' in res) {
            const serverResponse = res as import('http').ServerResponse
            serverResponse.writeHead(502, {
              'Content-Type': 'application/json'
            })
            serverResponse.end(
              JSON.stringify({
                error: 'Bad Gateway',
                message: `Service "${prefix.slice(1)}" is not available on port ${config.port}`
              })
            )
          }
        }
      }
    })
  )
}

app.get('/', (req, res) => {
  res.json({
    message: 'Scaffold Local Gateway',
    healthCheck: `http://localhost:${GATEWAY_PORT}/health`,
    services: Object.keys(services)
  })
})

app.listen(GATEWAY_PORT, () => {
  console.log(
    `\nScaffold Gateway running on http://localhost:${GATEWAY_PORT}\n`
  )
  console.log('Service mappings:')
  for (const [prefix, config] of Object.entries(services)) {
    console.log(`  ${prefix.padEnd(20)} -> localhost:${config.port}`)
  }
  console.log(`\nHealth check: http://localhost:${GATEWAY_PORT}/health\n`)
})
