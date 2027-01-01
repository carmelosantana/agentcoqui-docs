import { Footer, LastUpdated, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
import type { Metadata, Viewport } from 'next'
import { DocsSearch } from '@/components/docs-search'
import { UmamiAnalytics } from '@/components/umami-analytics'
import 'nextra-theme-docs/style.css'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Coqui Docs',
    template: '%s — Coqui Docs',
  },
  description:
    'Coqui is a lightweight, hackable agent runtime that adapts to how you work. Automate workflows, persist memory across sessions, schedule recurring tasks, and extend its abilities at runtime.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || 'https://docs.agentcoqui.com'
  ),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Coqui Docs',
    description:
      'Installation guides, feature references, and development docs for Coqui.',
    url: '/',
    siteName: 'Coqui Docs',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Coqui Docs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coqui Docs',
    description:
      'Installation guides, feature references, and development docs for Coqui.',
    images: ['/opengraph-image'],
  },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9f9f3' },
    { media: '(prefers-color-scheme: dark)', color: '#15171f' },
  ],
}

const navbar = (
  <Navbar
    logo={
      <span className="coqui-brand">
        Coqui<span className="coqui-brand__docs">docs</span>
      </span>
    }
  >
    <a href="https://agentcoqui.com" className="coqui-nav-link">Website</a>
    <a href="https://github.com/carmelosantana/coqui" className="coqui-nav-link">GitHub</a>
    <a href="https://discord.gg/TaCpZVqbbT" className="coqui-nav-link">Discord</a>
  </Navbar>
)

const footer = (
  <Footer>
    <div className="coqui-footer">
      <a href="https://agentcoqui.com" className="coqui-brand">Coqui</a>
      <p>MIT License © Carmelo Santana</p>
      <nav aria-label="Website, GitHub and Discord">
        <a href="https://agentcoqui.com" className="coqui-nav-link">Website</a>
        <a href="https://github.com/carmelosantana/coqui" className="coqui-nav-link">GitHub</a>
        <a href="https://discord.gg/TaCpZVqbbT" className="coqui-nav-link">Discord</a>
      </nav>
    </div>
  </Footer>
)

const search =
  process.env.NODE_ENV === 'development'
    ? null
    : <DocsSearch placeholder="Search Coqui docs..." />

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
    >
      {/* --accent and --paper from globals.css, for the parts Nextra colors itself. */}
      <Head
        color={{
          hue: { light: 231, dark: 229 },
          saturation: { light: 70, dark: 100 },
          lightness: { light: 48, dark: 81 },
        }}
        backgroundColor={{ light: '#f9f9f3', dark: '#15171f' }}
      />
      <body>
        <UmamiAnalytics />
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/carmelosantana/agentcoqui-docs"
          footer={footer}
          // Pages are generated from core docs by scripts/sync-docs.mjs, so there
          // is no per-page file to edit here; edits belong in carmelosantana/coqui.
          editLink={null}
          search={search}
          darkMode={true}
          lastUpdated={<LastUpdated locale="en-US">Last updated</LastUpdated>}
          feedback={{
            content: 'Give feedback',
            labels: 'documentation',
            link: 'https://github.com/carmelosantana/coqui/issues/new',
          }}
          navigation={{ prev: true, next: true }}
          sidebar={{ defaultMenuCollapseLevel: 1, autoCollapse: true, toggleButton: true }}
          toc={{
            title: 'On This Page',
            backToTop: 'Back to top',
            float: true,
          }}
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
