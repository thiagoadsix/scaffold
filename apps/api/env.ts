import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().optional(),
  LOG_LEVEL: z
    .enum(['DEBUG', 'INFO', 'WARN', 'ERROR', 'SILENT'])
    .default('INFO'),
  AWS_REGION: z.string().default('sa-east-1'),
  SERVICE_NAME: z.string().default('scaffold.services'),
  IS_OFFLINE: z
    .string()
    .default('false')
    .transform((v) => v === 'true')
})

export const env = envSchema.parse(process.env)
export type Env = z.infer<typeof envSchema>
