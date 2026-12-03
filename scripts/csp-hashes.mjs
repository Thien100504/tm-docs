// Writes the nginx snippet with the docs' Content-Security-Policy.
// VitePress puts a few inline <script> blocks in every page (dark mode check,
// the page hash map); the policy allows exactly those, by their sha256, and
// no other inline script — the docs share their origin with the app.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [dist, out] = process.argv.slice(2)
const hashes = new Set()

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (name.endsWith('.html')) {
      const html = readFileSync(path, 'utf8')
      for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
        if (m[1].trim()) hashes.add(`'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`)
      }
    }
  }
}
walk(dist)

const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')
writeFileSync(out, `add_header Content-Security-Policy "${csp}" always;\n`)
console.log(`CSP: ${hashes.size} inline script hash(es)`)
