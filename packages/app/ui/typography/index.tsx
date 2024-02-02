'use client'

import { clsx } from 'clsx'
import { ComponentProps, forwardRef } from 'react'
import { Text, Platform, Linking, Role } from 'react-native'
import { TextLink as SolitoTextLink } from 'solito/link'
import { cn } from '../utils'
import { MotiLink } from 'solito/moti'

import { tv, type VariantProps } from 'tailwind-variants'

const typographyVariants = tv({
  base: 'text-base text-black',
  variants: {
    variant: {
      h1: 'text-5xl font-extrabold',
      h2: 'text-4xl font-extrabold',
      h3: 'text-3xl font-bold',
      h4: 'text-xl font-bold',
      h5: 'text-base font-bold',
      h6: 'text-sm font-bold',
      p: 'text-base text-black',
      span: 'text-base text-black',
      strong: 'text-base font-bold',
      em: 'text-base italic',
      small: 'text-sm text-black',
      a: 'text-blue-500 hover:underline',
      blockquote: 'border-l-4 border-gray-400 pl-4 text-base italic'
    }
  }
})

const variantProps = {
  h1: {
    'aria-level': 1,
    role: 'heading'
  },
  h2: {
    'aria-level': 2,
    role: 'heading'
  },
  h3: { 'aria-level': 3, role: 'heading' },
  h4: { 'aria-level': 4, role: 'heading' },
  h5: {
    'aria-level': 5,
    role: 'heading'
  },
  h6: { 'aria-level': 6, role: 'heading' },
  p: {},
  span: {},
  strong: {},
  em: {},
  small: {},
  a: {},
  blockquote: {}
}

type defaultTextProps = {
  'aria-level'?: number
  role?: Role
}

type TypographyVariants = VariantProps<typeof typographyVariants>

export type TypographyProps = ComponentProps<typeof Text> &
  TypographyVariants & {
    as?: TypographyVariants['variant']
  }
export const Typography = ({
  variant = 'p',
  as = variant,
  className,
  ...props
}: TypographyProps) => {
  const defaults = variantProps[variant] as defaultTextProps
  return (
    <Text
      className={typographyVariants({ variant, className })}
      {...defaults}
      {...props}
    />
  )
}

/**
 * This is a more advanced component with custom styles and per-platform functionality
 */
export interface AProps extends ComponentProps<typeof Text> {
  href?: string
  target?: '_blank'
}

export const A = forwardRef<Text, AProps>(function A(
  { className = '', href, target, ...props },
  ref
) {
  const nativeAProps = Platform.select<Partial<AProps>>({
    web: {
      href,
      target,
      hrefAttrs: {
        rel: 'noreferrer',
        target
      }
    },
    default: {
      onPress: (event) => {
        props.onPress && props.onPress(event)
        if (Platform.OS !== 'web' && href !== undefined) {
          Linking.openURL(href)
        }
      }
    }
  })

  return (
    <Text
      role="link"
      className={`text-blue-500 hover:underline ${className}`}
      {...props}
      {...nativeAProps}
      ref={ref}
    />
  )
})

type TextLinkProps = ComponentProps<typeof SolitoTextLink>
export const TextLink = ({ className, children, ...props }: TextLinkProps) => {
  const defaultClassName =
    'text-bae font-bold hover:underline text-blue-500 max-h-full'
  return (
    <SolitoTextLink {...props}>
      <Typography className={clsx(defaultClassName, className)}>
        {children}
      </Typography>
    </SolitoTextLink>
  )
}

type AnimatedLinkProps = ComponentProps<typeof MotiLink> & {
  className?: string
  children: string
}
export const AnimatedLink = ({
  className,
  children,
  ...props
}: AnimatedLinkProps) => {
  const defaultClassName =
    'text-bae font-bold hover:underline text-blue-500 max-h-full'
  return (
    <MotiLink
      animate={({ hovered, pressed }) => {
        'worklet'

        return {
          scale: pressed ? 0.95 : hovered ? 1.1 : 1,
          rotateZ: pressed ? '0deg' : hovered ? '-3deg' : '0deg'
        }
      }}
      transition={{
        type: 'timing',
        duration: 150
      }}
      {...props}
    >
      <Typography className={clsx(defaultClassName, className)}>
        {children}
      </Typography>
    </MotiLink>
  )
}
