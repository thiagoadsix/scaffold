import type { APIGatewayProxyResultV2 } from 'aws-lambda'
import { type DomainErrorKind, isDomainError } from 'scaffold.core.errors'

const statusMap: Record<DomainErrorKind, number> = {
  NOT_FOUND: 404,
  FORBIDDEN: 403,
  CONFLICT: 409,
  VALIDATION: 400,
  INVALID_INPUT: 400,
  INTERNAL: 500
}

export function handleError(error: unknown): APIGatewayProxyResultV2 {
  if (isDomainError(error)) {
    const statusCode = statusMap[error.kind] ?? 500
    return {
      statusCode,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: error.code,
        message: error.message,
        path: error.path
      })
    }
  }

  console.error('Unhandled error:', error)
  return {
    statusCode: 500,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      error: 'INTERNAL_ERROR',
      message: 'Internal server error'
    })
  }
}
