import sharp from 'sharp'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const input = join(__dirname, '../public/logo-source.png')
const output = join(__dirname, '../public/logo.png')

const AMBER = [245, 158, 11]
const DEEP_ORANGE = [234, 88, 12]

function luminance(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b
}

function scaleRgb(rgb, targetLum) {
  const baseLum = luminance(...rgb)
  if (baseLum < 1) return rgb
  const scale = targetLum / baseLum
  return rgb.map((c) => Math.min(255, Math.max(0, Math.round(c * scale))))
}

function isNearBlack(r, g, b, threshold = 42) {
  return Math.max(r, g, b) < threshold
}

function isOrangeHalo(r, g, b, a) {
  if (a < 20) return true
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const sat = max === 0 ? 0 : (max - min) / max
  const lum = luminance(r, g, b)
  return lum < 90 && sat > 0.15 && r > g + 8 && r > b + 8
}

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: w, height: h } = info
const total = w * h
const isBackground = new Uint8Array(total)
const queue = []

for (let x = 0; x < w; x++) {
  for (const y of [0, h - 1]) {
    const idx = y * w + x
    const i = idx * 4
    if (isNearBlack(data[i], data[i + 1], data[i + 2])) queue.push(idx)
  }
}

for (let y = 0; y < h; y++) {
  for (const x of [0, w - 1]) {
    const idx = y * w + x
    const i = idx * 4
    if (isNearBlack(data[i], data[i + 1], data[i + 2])) queue.push(idx)
  }
}

while (queue.length > 0) {
  const idx = queue.pop()
  if (isBackground[idx]) continue

  const i = idx * 4
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]

  if (!isNearBlack(r, g, b) && !isOrangeHalo(r, g, b, data[i + 3])) continue

  isBackground[idx] = 1

  const x = idx % w
  const y = (idx - x) / w
  if (x > 0) queue.push(idx - 1)
  if (x < w - 1) queue.push(idx + 1)
  if (y > 0) queue.push(idx - w)
  if (y < h - 1) queue.push(idx + w)
}

for (let idx = 0; idx < total; idx++) {
  const i = idx * 4
  let r = data[i]
  let g = data[i + 1]
  let b = data[i + 2]
  let a = data[i + 3]

  if (isBackground[idx]) {
    data[i + 3] = 0
    continue
  }

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const sat = max === 0 ? 0 : (max - min) / max
  const lum = luminance(r, g, b)

  const isRedAccent = sat > 0.22 && r > g + 18 && r > b + 18 && lum > 35

  if (isRedAccent) {
    const target = lum > 140 ? AMBER : lum > 80 ? [251, 191, 36] : DEEP_ORANGE
    const [nr, ng, nb] = scaleRgb(target, lum)
    data[i] = nr
    data[i + 1] = ng
    data[i + 2] = nb
  }

  if (isOrangeHalo(r, g, b, a)) {
    data[i + 3] = 0
  }
}

let minX = w
let minY = h
let maxX = 0
let maxY = 0

for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4
    if (data[i + 3] > 10) {
      minX = Math.min(minX, x)
      minY = Math.min(minY, y)
      maxX = Math.max(maxX, x)
      maxY = Math.max(maxY, y)
    }
  }
}

const pad = 8
minX = Math.max(0, minX - pad)
minY = Math.max(0, minY - pad)
maxX = Math.min(w - 1, maxX + pad)
maxY = Math.min(h - 1, maxY + pad)
const cropW = maxX - minX + 1
const cropH = maxY - minY + 1

const cropped = Buffer.alloc(cropW * cropH * 4)
for (let y = 0; y < cropH; y++) {
  for (let x = 0; x < cropW; x++) {
    const src = ((minY + y) * w + (minX + x)) * 4
    const dst = (y * cropW + x) * 4
    cropped[dst] = data[src]
    cropped[dst + 1] = data[src + 1]
    cropped[dst + 2] = data[src + 2]
    cropped[dst + 3] = data[src + 3]
  }
}

await sharp(cropped, { raw: { width: cropW, height: cropH, channels: 4 } })
  .png()
  .toFile(output)

console.log(`Transparent logo saved to ${output} (${cropW}x${cropH})`)