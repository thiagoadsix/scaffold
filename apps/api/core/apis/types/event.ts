import type { APIGatewayProxyEventV2 } from 'aws-lambda'

export interface AuthContext {
  userId: string
  externalId: string
}

export interface JsonProxyEvent extends APIGatewayProxyEventV2 {
  auth: AuthContext
  payload: unknown
}
