import type { NextConfig } from 'next'
import { execFileSync } from 'node:child_process'

function getBuildTime() {
  if (process.env.NEXT_PUBLIC_BUILD_TIME) return process.env.NEXT_PUBLIC_BUILD_TIME
  try {
    const lastCommit = execFileSync('git', ['log', '-1', '--format=%cI'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    if (lastCommit) return lastCommit
  } catch {
    return new Date().toISOString()
  }
  return new Date().toISOString()
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  env: {
    NEXT_PUBLIC_BUILD_TIME: getBuildTime(),
  },
}

export default nextConfig
