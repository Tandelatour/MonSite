// Dessine le marbre des stèles hors de la page (voir marble.ts).
import { HEIGHT, WIDTH, paintMarble } from './marblePixels'
import type { MarbleTint } from './marblePixels'

const toBlob = (data: Uint8ClampedArray<ArrayBuffer>, options: ImageEncodeOptions) => {
  const canvas = new OffscreenCanvas(WIDTH, HEIGHT)
  canvas.getContext('2d')!.putImageData(new ImageData(data, WIDTH, HEIGHT), 0, 0)
  return canvas.convertToBlob(options)
}

async function draw({ id, tint }: { id: number, tint: MarbleTint }) {
  try {
    const pixels = paintMarble(tint)
    const [base, veins] = await Promise.all([toBlob(pixels.base, { type: 'image/jpeg', quality: .9 }), toBlob(pixels.veins, { type: 'image/png' })])
    self.postMessage({ id, base, veins })
  } catch {
    self.postMessage({ id }) // sans images, la page dessine elle-même
  }
}

// Une pierre à la fois : la première stèle, en haut de page, reçoit son marbre sans attendre les autres.
let queue = Promise.resolve()
self.onmessage = ({ data }: MessageEvent<{ id: number, tint: MarbleTint }>) => { queue = queue.then(() => draw(data)) }
