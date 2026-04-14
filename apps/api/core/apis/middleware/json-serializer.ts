import type { APIGatewayProxyResultV2 } from 'aws-lambda'
import type { ApiResponse } from '../types/api-response'

export function serializeResponse(
  response: ApiResponse
): APIGatewayProxyResultV2 {
  return {
    statusCode: response.statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: response.body ? JSON.stringify(response.body) : ''
  }
}
