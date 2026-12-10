'use client'

import type { ReactNode } from 'react'

import { Card } from '@heroui/react'
import { Icon } from '@iconify/react'
import Image from 'next/image'

import { LinkButton } from '@/components/ui/link-button'

export function ProjectList({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-6xl flex-col space-y-12 sm:space-y-16 lg:space-y-24">{children}</div>
}

export function Project({
  title,
  notice,
  description,
  projectLink,
  srcLink,
  image,
  imageWidth,
  imageHeight,
  idx,
}: {
  title: string
  notice?: string
  description: string
  projectLink: string
  srcLink?: string
  image: string
  imageWidth: number
  imageHeight: number
  idx: number
}) {
  return (
    <div
      className={`flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-x-8 w-full ${idx % 2 === 0
        ? 'lg:flex-row-reverse'
        : ''}`}
    >
      <Card className="p-3 sm:p-4 w-full flex flex-col h-full">
        <Card.Header className="p-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">{title}</h3>
            <p className="text-xs sm:text-sm text-muted">{notice}</p>
          </div>
        </Card.Header>
        <Card.Content className="px-3">
          <p className="text-sm sm:text-base text-muted">{description}</p>
        </Card.Content>
        <Card.Footer className="flex flex-row items-center gap-2 p-3">
          <LinkButton href={projectLink} variant="primary" className="font-semibold">
            View Project
            <Icon icon="solar:arrow-right-up-bold-duotone" width={18} height={18} />
          </LinkButton>
          {srcLink && (
            <LinkButton href={srcLink} variant="tertiary" isIconOnly aria-label={`${title} source code`}>
              <Icon icon="mdi:github" width={24} height={24} />
            </LinkButton>
          )}
        </Card.Footer>
      </Card>

      <div className="hidden sm:flex items-center justify-center w-full sm:w-auto sm:max-w-[200px] md:max-w-[250px] lg:max-w-xs shrink-0">
        <Image
          src={image}
          width={imageWidth}
          height={imageHeight}
          sizes="(min-width: 1024px) 320px, 250px"
          alt={`${title} project preview`}
          className="w-full h-auto object-contain rounded-lg"
        />
      </div>

      <div className="sm:hidden w-full">
        <Image
          src={image}
          width={imageWidth}
          height={imageHeight}
          sizes="100vw"
          alt={`${title} project preview`}
          className="w-full max-h-48 object-cover rounded-lg"
        />
      </div>
    </div>
  )
}
