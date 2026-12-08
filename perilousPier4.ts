import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const input = await readFile(join(import.meta.dirname, 'input4.txt'), 'utf-8') 
const tmp = input.split('\n').filter(Boolean).map(String)
const barcode = tmp.join('')

function findMinorPattern(colors: string): number {  
  for (let k = 1; k <= colors.length; k++) { 
    const rails = new Map<number, string>() 
    let ok = true

    for (let i = 0; i < colors.length; i++) {
      const t = i % k

      if (colors[i] === '?') continue

      if (!rails.get(t)) {
        rails.set(t, colors[i]!)
      } else if (rails.get(t) !== colors[i]) {
        ok = false
        break
      }
    }

    if (ok) return k
  }

  return 1
}

function sumPatterns(code: string): number {
  const minor = findMinorPattern(code)
  return minor
}

console.log(sumPatterns(barcode))
