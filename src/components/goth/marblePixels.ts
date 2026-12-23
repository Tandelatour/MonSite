// Pixels du marbre : calcul pur, sans page ni canvas, partagé par le worker et la page (voir marble.ts).
export type MarbleTint = { deep: string, tint: string, vein: string, seed: number }

export const WIDTH = 520
export const HEIGHT = 702

const hexToRgb = (hex: string) => [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16))
const mix = (a: number[], b: number[], t: number) => a.map((value, index) => value + (b[index] - value) * t)
const smooth = (t: number) => t * t * (3 - 2 * t)

function valueNoise(seed: number) {
  const hash = (x: number, y: number) => {
    let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0
    h = Math.imul(h ^ (h >>> 13), 1274126177)
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295
  }
  const noise = (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y)
    const fx = smooth(x - ix), fy = smooth(y - iy)
    const topLeft = hash(ix, iy), bottomLeft = hash(ix, iy + 1)
    const top = topLeft + (hash(ix + 1, iy) - topLeft) * fx
    const bottom = bottomLeft + (hash(ix + 1, iy + 1) - bottomLeft) * fx
    return top + (bottom - top) * fy
  }
  return (x: number, y: number, octaves = 5) => {
    let sum = 0, amplitude = .5, frequency = 1
    for (let octave = 0; octave < octaves; octave++) {
      sum += noise(x * frequency, y * frequency) * amplitude
      frequency *= 2.03
      amplitude *= .5
    }
    return sum
  }
}

export function paintMarble({ deep, tint, vein, seed }: MarbleTint) {
  const fbm = valueNoise(seed)
  const deepRgb = hexToRgb(deep), tintRgb = hexToRgb(tint), veinRgb = hexToRgb(vein)
  const base = new Uint8ClampedArray(WIDTH * HEIGHT * 4)
  const veins = new Uint8ClampedArray(WIDTH * HEIGHT * 4)

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const u = x / WIDTH, v = y / HEIGHT
      // Nuages profonds : la teinte du logo affleure à peine dans le noir.
      const cloud = fbm(u * 3.2 + 7, v * 3.2 + 3)
      // Veines principales : une onde sinusoïdale tordue par le bruit, en diagonale.
      // Peu d'octaves : de longues veines souples, pas des éclairs.
      const warp = fbm(u * 1.3, v * 1.3, 3) * 3.2 + fbm(u * 4 + 5, v * 4 + 9, 2) * .35
      const major = Math.abs(Math.sin((u * .9 + v * 1.25 + warp) * Math.PI))
      // Veinules : plus fines, plus rares, plus discrètes.
      const minor = Math.abs(Math.sin((u * 2.2 - v * 1.1 + fbm(u * 2.6 + 11, v * 2.6 + 2, 3) * 2.6) * Math.PI))
      const majorLine = Math.pow(Math.max(0, 1 - major / .035), 1.8)
      const minorLine = Math.pow(Math.max(0, 1 - minor / .018), 1.8) * .18
      const line = Math.min(1, majorLine + minorLine)
      const halo = Math.max(0, 1 - major / .35) * .1

      // Fond presque uni : la teinte ne fait qu'affleurer, la pierre reste sobre.
      const ground = mix(deepRgb, tintRgb, Math.pow(cloud, 2.6) * .38 + halo)
      const color = mix(ground, veinRgb, line * .2)
      const index = (y * WIDTH + x) * 4
      base[index] = color[0]
      base[index + 1] = color[1]
      base[index + 2] = color[2]
      base[index + 3] = 255
      veins[index] = veins[index + 1] = veins[index + 2] = 255
      veins[index + 3] = Math.round(Math.min(1, line * 1.4) * 255)
    }
  }

  return { base, veins }
}
