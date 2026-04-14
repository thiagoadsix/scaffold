import type {
  APIGatewayProxyEventV2,
  APIGatewayProxyResultV2
} from 'aws-lambda'
import {
  type ApiResponse,
  handleError,
  type JsonProxyEvent,
  serializeResponse
} from 'scaffold.core.apis'

type HandlerFn = (event: JsonProxyEvent) => ApiResponse | Promise<ApiResponse>

export function createApiHandler(
  handler: HandlerFn
): (event: APIGatewayProxyEventV2) => Promise<APIGatewayProxyResultV2> {
  return async (event: APIGatewayProxyEventV2) => {
    try {
      const proxyEvent = event as JsonProxyEvent

      if (event.body) {
        try {
          proxyEvent.payload = JSON.parse(event.body)
        } catch {
          proxyEvent.payload = null
        }
      }

      proxyEvent.auth = {
        userId: 'anonymous',
        externalId: 'anonymous'
      }

      const response = await handler(proxyEvent)
      return serializeResponse(response)
    } catch (error) {
      return handleError(error)
    }
  }
}
