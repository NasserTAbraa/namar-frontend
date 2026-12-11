// Renders favicons, app icons and the Open Graph image from the cleaned SVGs in public/brand.
// Run with `npm run brand` after changing any brand SVG. Outputs are committed.
import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const PUBLIC = new URL('../public/', import.meta.url)
const BRAND = new URL('brand/', PUBLIC)
// Brand navy from logo.svg (#00152f). Raster backgrounds cannot read CSS tokens.
const NAVY_DEEP = '#00152f'

const mark = new URL('mark.svg', BRAND)
const logoDark = new URL('logo-dark.svg', BRAND)

const png = (input, size) => sharp(input.pathname.slice(1), { density: 300 }).resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()

/** Minimal ICO container holding PNG-encoded images (supported by all current browsers). */
function toIco(images) {
  const header = Buffer.alloc(6 + images.length * 16)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, i) => {
    const e = 6 + i * 16
    header.writeUInt8(size >= 256 ? 0 : size, e)
    header.writeUInt8(size >= 256 ? 0 : size, e + 1)
    header.writeUInt16LE(1, e + 4)
    header.writeUInt16LE(32, e + 6)
    header.writeUInt32LE(data.length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map(i => i.data)])
}

async function tile(size, inner) {
  const icon = await png(mark, Math.round(size * inner))
  return sharp({ create: { width: size, height: size, channels: 4, background: NAVY_DEEP } })
    .composite([{ input: icon, gravity: 'centre' }])
    .png()
    .toBuffer()
}

const ico = toIco(await Promise.all([16, 32, 48].map(async size => ({ size, data: await png(mark, size) }))))
await writeFile(new URL('favicon.ico', PUBLIC), ico)
await writeFile(new URL('apple-touch-icon.png', PUBLIC), await tile(180, 0.72))
await writeFile(new URL('icon-192.png', PUBLIC), await tile(192, 0.72))
await writeFile(new URL('icon-512.png', PUBLIC), await tile(512, 0.72))

const logo = await sharp(logoDark.pathname.slice(1), { density: 300 }).resize({ width: 760 }).png().toBuffer()
await sharp({ create: { width: 1200, height: 630, channels: 4, background: NAVY_DEEP } })
  .composite([{ input: logo, gravity: 'centre' }])
  .png({ compressionLevel: 9 })
  .toFile(new URL('og-image.png', PUBLIC).pathname.slice(1))

console.log('Brand assets written to public/')
