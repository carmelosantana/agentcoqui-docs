// Checks a running copy of the docs: node deploy/check.mjs http://localhost:8080
// Every page in content/ answers with its own title, and search, the share picture and the 404 page work.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

const base = (process.argv[2] || 'https://docs.agentcoqui.com').replace(/\/$/, '')
const get = path => fetch(base + path, { redirect: 'manual' })

const content = new URL('../content/', import.meta.url)
const pages = readdirSync(content, { recursive: true })
  .filter(file => file.endsWith('.mdx'))
  .map(file => ({
    route: '/' + file.replace(/\.mdx$/, '').replace(/(^|\/)index$/, ''),
    title: readFileSync(new URL(file, content), 'utf8').match(/^title: *["']?(.*?)["']?$/m)[1],
  }))
assert.ok(pages.length > 20, `${pages.length} pages`)

const plain = html => html.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"')
const assets = new Set()
await Promise.all(pages.map(async ({ route, title }) => {
  const res = await get(route)
  assert.equal(res.status, 200, route)
  assert.match(res.headers.get('content-type'), /^text\/html/, route)
  const html = await res.text()
  assert.ok(plain(html.match(/<title>(.*?)<\/title>/)[1]).startsWith(title), `${route}: title`)
  for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"]+\.(?:js|css|png|webp|svg|woff2)[^"]*)"/g)) assets.add(plain(url))
  if (route !== '/') {
    const slash = await get(route + '/')
    assert.ok([301, 308].includes(slash.status), `${route}/ gives ${slash.status}`)
    assert.equal(new URL(slash.headers.get('location'), base).pathname, route)
  }
}))
await Promise.all([...assets].map(async url => assert.equal((await get(url)).status, 200, url)))

const og = await get('/opengraph-image')
assert.equal(og.headers.get('content-type'), 'image/png')
const png = Buffer.from(await og.arrayBuffer())
assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])

const search = await get('/_pagefind/pagefind.js')
assert.equal(search.status, 200, 'search script')
assert.match(search.headers.get('content-type'), /javascript/)
const entry = await (await get('/_pagefind/pagefind-entry.json')).json()
assert.ok(Object.values(entry.languages)[0].page_count >= pages.length, 'every page is in the search index')

for (const [old, now] of [['/features/channels', '/features'], ['/features/todos', '/features'], ['/features/profiles', '/features/personas'], ['/examples/profiles/deliberate-operator', '/examples/personas/deliberate-operator']]) {
  const res = await get(old)
  assert.equal(res.status, 301, old)
  assert.equal(new URL(res.headers.get('location'), base).pathname, now)
  assert.equal((await get(now)).status, 200, now)
}

const missing = await get('/no-such-page')
assert.equal(missing.status, 404)
assert.match(await missing.text(), /404/)

const { headers } = await get('/')
assert.equal(headers.get('x-content-type-options'), 'nosniff')
assert.equal(headers.get('x-frame-options'), 'DENY')

console.log(`${base}: ${pages.length} pages, ${assets.size} files, search, share picture and 404 all fine`)
