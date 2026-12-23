// [1] Marbre procédural, généré une seule fois par projet (canvas), puis mis en cache.
// Deux images : le marbre teinté et un masque des veines, que le reflet de la carte fait briller.
// Le calcul est lourd (365 000 pixels par projet) : il se fait dans un worker (marble.worker.ts),
// pour que la page reste fluide pendant que la pierre se dessine.
import { HEIGHT, WIDTH, paintMarble } from './marblePixels'
import type { MarbleTint } from './marblePixels'

export type MarbleMaps = { base: string, veins: string }
export type MarbleReply = { id: number, base?: Blob, veins?: Blob }

const cache = new Map<string, Promise<MarbleMaps>>()
const waiting = new Map<number, (reply: MarbleReply | null) => void>()
let worker: Worker | null = null
let workerBroken = typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined'
let nextId = 0

function giveUpOnWorker() {
  workerBroken = true
  worker?.terminate()
  worker = null
  waiting.forEach(resolve => resolve(null))
  waiting.clear()
}

function askWorker(tint: MarbleTint): Promise<MarbleReply | null> {
  if (workerBroken) return Promise.resolve(null)
  return new Promise(resolve => {
    try {
      if (!worker) {
        worker = new Worker(new URL('./marble.worker.ts', import.meta.url), { type: 'module' })
        worker.onmessage = ({ data }: MessageEvent<MarbleReply>) => { waiting.get(data.id)?.(data); waiting.delete(data.id) }
        worker.onerror = giveUpOnWorker
      }
      const id = nextId++
      waiting.set(id, resolve)
      worker.postMessage({ id, tint })
    } catch {
      giveUpOnWorker()
      resolve(null)
    }
  })
}

// Navigateurs sans worker graphique (Safari avant 16.4) : même dessin, sur la page.
function drawOnPage(tint: MarbleTint): MarbleMaps {
  const pixels = paintMarble(tint)
  const toCanvas = (data: Uint8ClampedArray<ArrayBuffer>) => {
    const canvas = document.createElement('canvas')
    canvas.width = WIDTH
    canvas.height = HEIGHT
    canvas.getContext('2d')!.putImageData(new ImageData(data, WIDTH, HEIGHT), 0, 0)
    return canvas
  }
  return { base: toCanvas(pixels.base).toDataURL('image/jpeg', .9), veins: toCanvas(pixels.veins).toDataURL('image/png') }
}

export function createMarble({ deep, tint, vein, seed }: MarbleTint): Promise<MarbleMaps> {
  const key = [deep, tint, vein, seed].join('|')
  let maps = cache.get(key)
  if (!maps) {
    maps = askWorker({ deep, tint, vein, seed }).then(reply => reply?.base && reply.veins
      ? { base: URL.createObjectURL(reply.base), veins: URL.createObjectURL(reply.veins) }
      : drawOnPage({ deep, tint, vein, seed }))
    cache.set(key, maps)
  }
  return maps
}
