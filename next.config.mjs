import nextra from 'nextra'
import { dark, light } from './syntax-themes.mjs'

const withNextra = nextra({
  // Content lives under content/ directory
  defaultShowCopyCode: true,
  mdxOptions: {
    rehypePrettyCodeOptions: { theme: { light, dark } },
  },
})

/** @type {import('next').NextConfig} */
export default withNextra({
  // Plain files in out/, served by nginx (Dockerfile).
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
})
