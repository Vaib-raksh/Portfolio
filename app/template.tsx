'use client'

import { PageTransition } from '@/components/site'

export default function Template({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PageTransition>{children}</PageTransition>
}
