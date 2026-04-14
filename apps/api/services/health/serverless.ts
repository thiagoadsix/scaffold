import type { AWS } from '@serverless/typescript'
import { createServerlessConfig } from 'scaffold.core.aws'

const serverlessConfiguration: AWS = createServerlessConfig({
  service: 'health',
  custom: {
    'serverless-offline': {
      httpPort: 3005,
      lambdaPort: 3006
    }
  },
  functions: {
    check: {
      handler: 'handlers/http/check/handler.handle',
      events: [
        {
          httpApi: {
            path: '/health',
            method: 'get'
          }
        }
      ]
    }
  }
})

module.exports = serverlessConfiguration
