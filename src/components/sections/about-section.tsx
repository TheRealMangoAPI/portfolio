'use client'

import type { ReactNode } from 'react'

import { Popover } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useEffect, useRef, useState } from 'react'

import { BentoBox, BentoBoxItem } from '@/components/ui/bento-box'
import { Section, SectionTitle } from '@/components/ui/section'

export function AboutSection() {
  return (
    <Section id="about" className="flex-col pt-16 sm:pt-24 lg:pt-36">
      <SectionTitle
        title="A Glimpse Into My World"
        subTitle="ABOUT ME"
        description="Learn more about me, what I do, and what I'm passionate about."
      />
      <BentoBox className="w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <BentoBoxItem className="col-span-1">
          <h3 className="text-base sm:text-lg font-semibold">Who Am I?</h3>
          <p className="mt-2 text-xs sm:text-sm text-muted">
            I&apos;m an 18-year-old guy from Switzerland who loves to code and build
            things. I&apos;ve been coding for 7 years now and I&apos;m passionate about
            web development, design, and technology.
          </p>
        </BentoBoxItem>

        <BentoBoxItem className="col-span-1 sm:col-span-2 lg:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold">My Toolbox</h3>
          <p className="mt-2 text-xs sm:text-sm text-muted">
            Explore the technologies I use to build projects and websites.
          </p>
          <div className="flex w-full">
            <ul className="mt-3 sm:mt-4 grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 lg:gap-4 w-full">
              <ToolboxItem icon={<Icon icon="devicon:nextjs" />}>Next.js</ToolboxItem>
              <ToolboxItem icon={<Icon icon="devicon:tailwindcss" />}>Tailwind</ToolboxItem>
              <ToolboxItem icon={<Icon icon="devicon:docker" />}>Docker</ToolboxItem>
              <ToolboxItem icon={<Icon icon="devicon:postgresql" />}>PostgreSQL</ToolboxItem>
              <ToolboxItem icon={<Icon icon="devicon:unity" />}>Unity</ToolboxItem>
              <ToolboxItem icon={<Icon icon="devicon:typescript" />}>TypeScript</ToolboxItem>
              <ToolboxItem icon={<Icon icon="devicon:cplusplus" />}>C++</ToolboxItem>
              <ToolboxItem icon={<Icon icon="devicon:csharp" />}>C#</ToolboxItem>
            </ul>
          </div>
        </BentoBoxItem>

        <BentoBoxItem className="col-span-1 sm:col-span-2 lg:col-span-2">
          <h3 className="text-base sm:text-lg font-semibold">Beyond the Code</h3>
          <p className="mt-2 text-xs sm:text-sm text-muted">
            Explore my interests, hobbies, and what I do when I&apos;m not coding.
          </p>
          <div className="flex w-full">
            <ul className="mt-3 sm:mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 lg:gap-4 w-full">
              <InterestsItem
                icon={<Icon icon="mdi:laptop" />}
                content="I love building and tinkering with computers and other tech."
              >
                Hardware
              </InterestsItem>
              <InterestsItem
                icon={<Icon icon="mdi:gamepad-variant" />}
                content="I enjoy playing video games, especially with friends."
              >
                Gaming
              </InterestsItem>
              <InterestsItem
                icon={<Icon icon="mdi:gym" />}
                content="I like to stay active and go to the gym regularly."
              >
                Fitness
              </InterestsItem>
              <InterestsItem
                icon={<Icon icon="mdi:music" />}
                content="I'm a big fan of music and love discovering new artists and genres."
              >
                Music
              </InterestsItem>
              <InterestsItem
                icon={<Icon icon="mdi:shield-lock" />}
                content="I enjoy pentesting, CTF challenges, and hunting for vulnerabilities on bug bounty platforms."
              >
                Cybersecurity
              </InterestsItem>
            </ul>
          </div>
        </BentoBoxItem>

        <BentoBoxItem className="col-span-1">
          <h3 className="text-base sm:text-lg font-semibold">Cybersecurity & CTF</h3>
          <p className="mt-2 text-xs sm:text-sm text-muted">
            Top 30% on TryHackMe with 18 completed rooms. Active bug bounty hunter on HackerOne with 4 reported vulnerabilities.
          </p>
          <div className="flex w-full">
            <ul className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:gap-3 lg:gap-4 w-full">
              <ToolboxItem icon={<Icon icon="simple-icons:tryhackme" />}>TryHackMe</ToolboxItem>
              <ToolboxItem icon={<Icon icon="simple-icons:hackerone" />}>HackerOne</ToolboxItem>
            </ul>
          </div>
        </BentoBoxItem>
      </BentoBox>
    </Section>
  )
}

function ToolboxItem({
  children,
  icon,
}: {
  children: ReactNode
  icon: ReactNode
}) {
  return (
    <li className="flex flex-row items-center rounded-md border border-border px-2 py-1.5 sm:py-1 text-xs sm:text-sm min-h-[36px] sm:min-h-[32px]">
      <span className="mr-1.5 sm:mr-2 shrink-0">{icon}</span>
      <span className="truncate">{children}</span>
    </li>
  )
}

function InterestsItem({
  children,
  icon,
  content,
}: {
  children: ReactNode
  icon: ReactNode
  content: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const itemRef = useRef<HTMLLIElement>(null)
  const popoverRef = useRef<HTMLElement>(null)

  // Non-modal popovers keep the page scrollable but don't close on outside clicks by themselves
  useEffect(() => {
    if (!isOpen)
      return
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (!itemRef.current?.contains(target) && !popoverRef.current?.contains(target))
        setIsOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [isOpen])

  return (
    <li ref={itemRef}>
      <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
        <Popover.Trigger className="flex w-full cursor-pointer flex-row items-center rounded-md border border-border px-2 py-1.5 sm:py-1 text-xs sm:text-sm min-h-[36px] sm:min-h-[32px] hover:bg-default transition-colors">
          <span className="mr-1.5 sm:mr-2 shrink-0">{icon}</span>
          <span className="truncate">{children}</span>
        </Popover.Trigger>
        <Popover.Content placement="bottom" offset={8} isNonModal ref={popoverRef} className="rounded-xl border border-border">
          <Popover.Arrow />
          <Popover.Dialog className="max-w-[220px] sm:max-w-[240px] break-words px-3 py-2 text-xs sm:text-sm">
            {content}
          </Popover.Dialog>
        </Popover.Content>
      </Popover>
    </li>
  )
}
