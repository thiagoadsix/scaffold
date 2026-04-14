import type { AWS } from '@serverless/typescript'

interface ServiceConfig {
  service: string
  custom?: Record<string, unknown>
  provider?: Partial<AWS['provider']>
  functions: AWS['functions']
  resources?: AWS['resources']
}

export function createServerlessConfig(config: ServiceConfig): AWS {
  const baseCustom = {
    esbuild: {
      bundle: true,
      minify: true,
      sourcemap: true,
      target: 'node22',
      platform: 'node',
      concurrency: 10
    },
    'serverless-offline': {
      httpPort: 3000,
      lambdaPort: 3001,
      noPrependStageInUrl: true,
      ...((config.custom?.['serverless-offline'] as Record<string, unknown>) ??
        {})
    },
    ...config.custom
  }

  return {
    service: `scaffold-${config.service}`,
    frameworkVersion: '4',
    plugins: ['serverless-offline'],
    provider: {
      name: 'aws',
      runtime: 'nodejs22.x',
      architecture: 'arm64',
      region: 'sa-east-1',
      stage: '${opt:stage, "local"}',
      environment: {
        SERVICE_NAME: `myapp.${config.service}`,
        IS_OFFLINE: '${env:IS_OFFLINE, "false"}',
        LOG_LEVEL: '${env:LOG_LEVEL, "INFO"}',
        ...config.provider?.environment
      },
      ...config.provider
    },
    custom: baseCustom,
    functions: config.functions,
    resources: config.resources
  }
}
