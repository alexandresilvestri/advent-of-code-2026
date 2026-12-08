import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const input = await readFile(join(import.meta.dirname, 'input3.txt'), 'utf-8')
const spots = input.split('\n').filter(Boolean).map(String)

const setCords = new Set<string>()
const columnLength = spots[0]!.length
const rowLength = spots.length
let counter = 0

let r = 0
for (const spot of spots) {
  for (let c = 0; spot.length > c - 1; c++) {
    if (spot[c] === '#') {
      setCords.add(`${r},${c}`)
    }
  }
  r++
} 

setCords.forEach(
  cord => {
    const [r, c] = cord.split(',').map(Number)
    for (let dc = 1; dc < columnLength - c! ; dc++) {
      for (let dr = 0; dr < rowLength; dr++) {
        const right = `${r! + dr},${c! + dc}`
        const downLeft = `${r! + dc},${c! - dr}`   
        const downRight = `${r! + dc + dr},${c! + dc - dr}`
        if (setCords.has(right) && setCords.has(downLeft) && setCords.has(downRight)) counter++
      }
    }
  }
)

console.log(counter)

