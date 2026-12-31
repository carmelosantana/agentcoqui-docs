import nextra from 'nextra'

const withNextra = nextra({
  // Content lives under content/ directory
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
