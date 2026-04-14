export type DomainErrorKind =
  | 'NOT_FOUND'
  | 'VALIDATION'
  | 'CONFLICT'
  | 'INTERNAL'
  | 'FORBIDDEN'
  | 'INVALID_INPUT'

export interface DomainError extends Error {
  kind: DomainErrorKind
  code: string
  path?: string
}

export function createDomainError(
  kind: DomainErrorKind,
  code: string,
  message: string,
  path?: string
): DomainError {
  const error = new Error(message) as DomainError
  error.kind = kind
  error.code = code
  error.path = path
  return error
}

export function isDomainError(error: unknown): error is DomainError {
  return error instanceof Error && 'kind' in error && 'code' in error
}
