import type { ComponentProps, ReactNode } from 'react'
import { buttonVariants, cn } from '@heroui/styles'
import NextLink from 'next/link'

type ButtonVariantProps = NonNullable<Parameters<typeof buttonVariants>[0]>

interface LinkButtonProps extends Omit<ComponentProps<'a'>, 'href'> {
  href: string
  children: ReactNode
  variant?: ButtonVariantProps['variant']
  size?: ButtonVariantProps['size']
  isIconOnly?: boolean
}

/** A link styled as a HeroUI button. External links open in a new tab. */
export function LinkButton({ href, children, variant, size, isIconOnly, className, ...props }: LinkButtonProps) {
  const classes = cn(buttonVariants({ variant, size, isIconOnly }), className)

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <NextLink href={href} className={classes} {...props}>
      {children}
    </NextLink>
  )
}
