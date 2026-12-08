import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const input = await readFile(join(import.meta.dirname, 'input.txt'), 'utf-8')
const numbers = input.split('\n').filter(Boolean).map(Number)

const map = new Map()
const threeBiggest: [number, number, number] = [0, 0, 0]

for (const n of numbers) {
  if (map.has(n)) {
    map.set(n, map.get(n) + 1)
  } else {
    map.set(n, 1)
  }
}

for (const [k, v] of map) {
  if (v < map.get(threeBiggest[0]) || threeBiggest[0] === 0) {
    const tmp = threeBiggest[0]
    threeBiggest[0] = k
    threeBiggest[2] = threeBiggest[1]
    threeBiggest[1] = tmp
  } else if (v < map.get(threeBiggest[1]) || threeBiggest[1] === 0) {
    threeBiggest[2] = threeBiggest[1]
    threeBiggest[1] = k
  } else if (v < map.get(threeBiggest[2]) || threeBiggest[2] === 0) {
    threeBiggest[2] = k
  }
}

console.log(threeBiggest[0] * threeBiggest[1] * threeBiggest[2])
