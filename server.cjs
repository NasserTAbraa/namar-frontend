#!/usr/bin/env node
/*
 * Minimal static file server for the generated site (no dependencies, Node 18+).
 * Used as the "Application startup file" in cPanel's Setup Node.js App, and by `npm run preview`.
 *
 *   node server.cjs [rootDir]
 *
 * rootDir defaults to ./public next to this file. PORT defaults to 3000 (cPanel sets it).
 * Must stay in sync with public/.htaccess (same headers, same caching rules).
 */
'use strict'

const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const ROOT = path.resolve(process.argv[2] || process.env.STATIC_ROOT || path.join(__dirname, 'public'))
const PORT = Number(process.env.PORT) || 3000

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.xsl': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
}

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    'default-src \'self\'',
    'script-src \'self\' \'unsafe-inline\' \'wasm-unsafe-eval\'',
    'style-src \'self\' \'unsafe-inline\'',
    'img-src \'self\' data:',
    'font-src \'self\'',
    'connect-src \'self\' https://api.web3forms.com',
    'form-action \'self\' https://api.web3forms.com',
    'frame-ancestors \'none\'',
    'base-uri \'self\'',
  ].join('; '),
}

/** Resolves a URL path to a file inside ROOT, or null. Never escapes ROOT. */
function resolveFile(urlPath) {
  let decoded
  try {
    decoded = decodeURIComponent(urlPath)
  }
  catch {
    return null
  }
  // Never serve dotfiles such as .htaccess.
  if (decoded.split('/').some(part => part.startsWith('.'))) return null
  const target = path.resolve(ROOT, `.${path.posix.normalize(decoded)}`)
  if (target !== ROOT && !target.startsWith(ROOT + path.sep)) return null
  const candidates = [target, path.join(target, 'index.html'), `${target}.html`]
  for (const file of candidates) {
    try {
      if (fs.statSync(file).isFile()) return file
    }
    catch { /* try next */ }
  }
  return null
}

function cacheControl(urlPath, file) {
  if (urlPath.startsWith('/_nuxt/') || urlPath.startsWith('/_fonts/')) return 'public, max-age=31536000, immutable'
  if (file.endsWith('.html') || file.endsWith('.json')) return 'no-cache'
  return 'public, max-age=86400'
}

/** Serves a precompressed sibling (.br / .gz from nuxt generate) when the client accepts it. */
function pickEncoding(file, acceptEncoding) {
  for (const [token, ext] of [['br', '.br'], ['gzip', '.gz']]) {
    if (acceptEncoding.includes(token) && fs.existsSync(file + ext)) return { file: file + ext, encoding: token }
  }
  return { file, encoding: null }
}

function send(req, res, status, file, urlPath) {
  const type = TYPES[path.extname(file)] || 'application/octet-stream'
  const { file: body, encoding } = pickEncoding(file, String(req.headers['accept-encoding'] || ''))
  const headers = { ...SECURITY_HEADERS, 'Content-Type': type, 'Cache-Control': cacheControl(urlPath, file), 'Vary': 'Accept-Encoding' }
  if (encoding) headers['Content-Encoding'] = encoding
  res.writeHead(status, headers)
  if (req.method === 'HEAD') return res.end()
  fs.createReadStream(body).on('error', () => res.destroy()).pipe(res)
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' })
    return res.end()
  }
  const urlPath = new URL(req.url || '/', 'http://localhost').pathname
  const file = resolveFile(urlPath)
  if (file) return send(req, res, 200, file, urlPath)

  // Prerendered, localised not-found page (falls back to the SPA shell if missing).
  const localeDir = urlPath === '/en' || urlPath.startsWith('/en/') ? 'en' : ''
  const notFound = [path.join(ROOT, localeDir, 'not-found', 'index.html'), path.join(ROOT, '404.html')].find(file => fs.existsSync(file))
  if (notFound) return send(req, res, 404, notFound, urlPath)
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end('Not found')
})

server.listen(PORT, () => {
  console.log(`Serving ${ROOT} on http://localhost:${PORT}`)
})
