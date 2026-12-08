import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const input = (await readFile(join(import.meta.dirname, 'input2.txt'), 'utf-8')).trim()
const colors = new Map<string, number>([ ['r', 0], ['o', 0], ['y', 0], ['g', 0], ['b', 0], ['v', 0] ]) 
let acc: number = 0

for (const step of input) { colors.set(step, colors.get(step)! + 1) }

for (const color of colors.values()) {
  acc += ((color - 1) * 6) + 5
}

console.log(acc + 1)
