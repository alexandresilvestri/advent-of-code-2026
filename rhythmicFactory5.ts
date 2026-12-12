const buttons = [
  'addNine',
  'addSeven',
  'multiplyByNine',
  'multiplyBySix',
  'divide',
  'replaceZeroByOne',
  'replaceOneByNine',
  'oct',
  'deleteDigit'
]

function microwave(button: string, n: number): number {
  switch (button) {
    case 'addNine': return Number(`${n}9`)
    case 'addSeven': return Number(`${n}7`)
    case 'multiplyByNine': return n * 9
    case 'multiplyBySix': return n * 6
    case 'divide': return Math.floor(n / 3)
    case 'replaceZeroByOne': return Number(String(n).replaceAll('0', '1'))
    case 'replaceOneByNine': return Number(String(n).replaceAll('1', '9'))
    case 'oct': return Number(n.toString(8))
    case 'deleteDigit': return Number(String(n).slice(0, -1))
    default: return n
  }
}

function pressButtons(n: number, results: Set<number>): void {
  if (results.has(n)) return
  results.add(n)

  for (const button of buttons) {
    const next = microwave(button, n)
    pressButtons(next > 9999 ? n : next, results)
  }
}

const calcAllCombinations = () => {
  const results = new Set<number>()
  pressButtons(0, results)
  return [...results].reduce((acc, n) => acc + n, 0) 
}

console.log(calcAllCombinations())

