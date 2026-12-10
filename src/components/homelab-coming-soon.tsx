'use client'

import { Button, Link } from '@heroui/react'
import { Icon } from '@iconify/react'

import { Section } from '@/components/ui/section'

export function HomelabComingSoon() {
  return (
    <>
      <div className="fixed top-4 left-4 sm:top-8 sm:left-8 z-20">
        <Button
          as={Link}
          href="/#projects"
          variant="bordered"
          radius="full"
          className="bg-black/40 backdrop-blur-xl font-semibold"
          startContent={<Icon icon="material-symbols:arrow-back" width={18} height={18} />}
        >
          <span className="flex items-center gap-1.5">
            <span className="scale-110">🥭</span>
            MangoAPI
          </span>
        </Button>
      </div>

      <Section className="flex-col h-[100svh] text-center">
        <p className="animate-gradient bg-gradient-to-r from-primary to-secondary bg-300% bg-clip-text font-bold text-transparent text-xs sm:text-sm">
          HOMELAB
        </p>
        <h1 className="mt-2 text-4xl sm:text-6xl lg:text-7xl font-black">
          Coming Soon
        </h1>
        <p className="mt-4 max-w-md lg:max-w-lg text-sm sm:text-base text-foreground-500">
          The hardware, the cluster and everything I self-host, including this website.
          I&apos;m writing it up right now.
        </p>
      </Section>
    </>
  )
}
