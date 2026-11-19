// Derives trimmed logo files from the supplied artwork without redrawing it.
//   public/images/logo.png        original colours, transparent padding trimmed
//   public/images/logo-light.png  navy ink swapped to ivory for dark backgrounds; gold accents kept
// Run: node scripts/logo-variants.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { deflateSync, inflateSync } from 'node:zlib'

const SOURCE = 'public/images/legacy-prime-estate-logo.png'
const PAD = 6
const IVORY = [248, 246, 241]

function readPng(file) {
  const buf = readFileSync(file)
  let offset = 8
  let header
  const data = []
  while (offset < buf.length) {
    const length = buf.readUInt32BE(offset)
    const type = buf.toString('ascii', offset + 4, offset + 8)
    const chunk = buf.subarray(offset + 8, offset + 8 + length)
    if (type === 'IHDR') header = chunk
    if (type === 'IDAT') data.push(chunk)
    offset += 12 + length
  }
  const width = header.readUInt32BE(0)
  const height = header.readUInt32BE(4)
  if (header[8] !== 8 || header[9] !== 6) throw new Error('Expected 8-bit RGBA PNG')
  const raw = inflateSync(Buffer.concat(data))
  const stride = width * 4
  const pixels = Buffer.alloc(height * stride)
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)]
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1))
    for (let x = 0; x < stride; x++) {
      const left = x >= 4 ? pixels[y * stride + x - 4] : 0
      const up = y ? pixels[(y - 1) * stride + x] : 0
      const corner = x >= 4 && y ? pixels[(y - 1) * stride + x - 4] : 0
      let value = line[x]
      if (filter === 1) value += left
      else if (filter === 2) value += up
      else if (filter === 3) value += (left + up) >> 1
      else if (filter === 4) {
        const p = left + up - corner
        const pa = Math.abs(p - left)
        const pb = Math.abs(p - up)
        const pc = Math.abs(p - corner)
        value += pa <= pb && pa <= pc ? left : pb <= pc ? up : corner
      }
      pixels[y * stride + x] = value & 255
    }
  }
  return { width, height, pixels }
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function crc32(buf) {
  let c = 0xffffffff
  for (const byte of buf) c = crcTable[(c ^ byte) & 255] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length)
  out.writeUInt32BE(data.length, 0)
  out.write(type, 4, 'ascii')
  data.copy(out, 8)
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length)
  return out
}

function writePng(file, { width, height, pixels }) {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header[8] = 8
  header[9] = 6
  const stride = width * 4
  const raw = Buffer.alloc(height * (stride + 1))
  for (let y = 0; y < height; y++) pixels.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride)
  writeFileSync(
    file,
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IHDR', header),
      chunk('IDAT', deflateSync(raw, { level: 9 })),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  )
}

const source = readPng(SOURCE)
let minX = source.width
let minY = source.height
let maxX = 0
let maxY = 0
for (let y = 0; y < source.height; y++) {
  for (let x = 0; x < source.width; x++) {
    if (source.pixels[(y * source.width + x) * 4 + 3] > 8) {
      minX = Math.min(minX, x)
      maxX = Math.max(maxX, x)
      minY = Math.min(minY, y)
      maxY = Math.max(maxY, y)
    }
  }
}
minX = Math.max(0, minX - PAD)
minY = Math.max(0, minY - PAD)
maxX = Math.min(source.width - 1, maxX + PAD)
maxY = Math.min(source.height - 1, maxY + PAD)

const width = maxX - minX + 1
const height = maxY - minY + 1
const trimmed = Buffer.alloc(width * height * 4)
for (let y = 0; y < height; y++) {
  source.pixels.copy(trimmed, y * width * 4, ((minY + y) * source.width + minX) * 4, ((minY + y) * source.width + maxX + 1) * 4)
}
writePng('public/images/logo.png', { width, height, pixels: trimmed })

// Gold pixels are warm (red well above blue); everything else is navy ink
const light = Buffer.from(trimmed)
for (let i = 0; i < light.length; i += 4) {
  const r = light[i]
  const b = light[i + 2]
  const warm = r - b > 30 && r > 90
  if (!warm) {
    light[i] = IVORY[0]
    light[i + 1] = IVORY[1]
    light[i + 2] = IVORY[2]
  }
}
writePng('public/images/logo-light.png', { width, height, pixels: light })

console.log(`logo trimmed to ${width}x${height} (from ${source.width}x${source.height})`)
