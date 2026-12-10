import type { Metadata } from 'next'
import { HomelabComingSoon } from '@/components/homelab-coming-soon'
import { Navigation } from '@/components/navigation'
import { PageBackground } from '@/components/page-background'

export const metadata: Metadata = {
  title: 'Homelab',
  description: 'My self-hosted homelab. A full write-up is coming soon.',
}

export default function HomelabPage() {
  return (
    <div className="min-h-screen w-full relative bg-black">
      <PageBackground />
      <Navigation />
      <HomelabComingSoon />
    </div>
  )
}
