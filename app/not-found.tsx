import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="coqui-missing">
      <p>404</p>
      <h1>There is no page <span>here.</span></h1>
      <p>
        Search the docs, or start again from{' '}
        <a href="/getting-started" className="coqui-doc-link">Getting Started</a>.
      </p>
    </main>
  )
}
