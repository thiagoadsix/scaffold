import {
  type ApiResponse,
  type JsonProxyEvent,
  Success
} from 'scaffold.core.apis'
import { createApiHandler } from 'scaffold.core.aws'

const handler = (_event: JsonProxyEvent): ApiResponse => {
  return new Success({
    data: {
      status: 'ok',
      service: 'scaffold-api',
      timestamp: new Date().toISOString()
    }
  })
}

export const handle = createApiHandler(handler)
