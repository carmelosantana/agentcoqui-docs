import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'
import type { MDXComponents } from 'mdx/types'
import type { ComponentPropsWithoutRef } from 'react'

const themeComponents = getThemeComponents()

function joinClassNames(...values: Array<string | undefined>) {
  return values.filter(Boolean).join(' ')
}

function isExternalHref(href: string) {
  return /^(https?:)?\/\//.test(href) || href.startsWith('mailto:')
}

function DocLink({
  className,
  href = '',
  rel,
  target,
  ...props
}: ComponentPropsWithoutRef<'a'>) {
  const external = isExternalHref(href)

  return (
    <a
      {...props}
      href={href}
      className={joinClassNames('coqui-doc-link', className)}
      rel={rel ?? (external ? 'noreferrer' : undefined)}
      target={target ?? (external ? '_blank' : undefined)}
    />
  )
}

function Callout({
  className,
  ...props
}: ComponentPropsWithoutRef<'blockquote'>) {
  return <blockquote {...props} className={joinClassNames('coqui-callout', className)} />
}

const ThemePre = themeComponents.pre
const SHELL_LANGUAGES = new Set(['bash', 'sh', 'shell', 'console'])

// Commands look like the homepage's terminal, files like its code samples.
function Pre({
  className,
  ...props
}: ComponentPropsWithoutRef<'pre'> & { 'data-language'?: string }) {
  const shell = SHELL_LANGUAGES.has(props['data-language'] ?? '')

  return <ThemePre {...props} className={joinClassNames(shell ? 'coqui-shell' : undefined, className)} />
}

export function useMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...themeComponents,
    a: DocLink,
    blockquote: Callout,
    pre: Pre,
    ...components,
  }
}
