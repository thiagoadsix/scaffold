interface ResponsePayload {
  statusCode: number
  body: Record<string, unknown> | null
}

export class Success implements ResponsePayload {
  statusCode = 200
  body: Record<string, unknown>
  constructor(payload: Record<string, unknown>) {
    this.body = payload
  }
}

export class Created implements ResponsePayload {
  statusCode = 201
  body: Record<string, unknown>
  constructor(payload: Record<string, unknown>) {
    this.body = payload
  }
}

export class NoContent implements ResponsePayload {
  statusCode = 204
  body = null
}

export class NotValid implements ResponsePayload {
  statusCode = 400
  body: Record<string, unknown>
  constructor(errors: Array<{ path: string; message: string }>) {
    this.body = { errors }
  }
}

export class NotAuthenticated implements ResponsePayload {
  statusCode = 401
  body = { error: 'Not authenticated' }
}

export class NotAuthorized implements ResponsePayload {
  statusCode = 403
  body = { error: 'Not authorized' }
}

export class NotFound implements ResponsePayload {
  statusCode = 404
  body = { error: 'Not found' }
}

export type ApiResponse =
  | Success
  | Created
  | NoContent
  | NotValid
  | NotAuthenticated
  | NotAuthorized
  | NotFound
