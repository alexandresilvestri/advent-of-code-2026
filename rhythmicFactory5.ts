function microwave(button: string, n: number): number {
    switch (button) {
      case 'addNine': if (n === 0) { return 9 } else { return Number('${n}9') }
      case 'addSeven': if (n === 0) { return 7 } else { return Number('${n}7') }
      case 'multiplyByNine': return n * 9
      case 'multiflyBySix': return n * 6
      case 'divide': return  Math.floor(n / 3)
      case 'replaceZeroByOne': return Number(String(n).replaceAll('0', '1'))
      case 'replaceOneByNine': return Number(String(n).replaceAll('1', '9')) 
      case 'oct': return Number(n.toString(8))
      case 'deleteDigit': return Number(String(n).slice(0, -1))
      default: 0
    }

  return 0
}

function calcAgainstAllButtons(button: number, times: number): number {
  const buttons: Record<number, string> = {
    1: 'addNine',
    2: 'addSeven',
    3: 'multiplybyNine',
    4: 'multiplybySeven',
    5: 'divide',
    6: 'replaceZeroByOne',
    7: 'replaceOneByNine',
    8: 'oct',
    9: 'deleteDigit'
  }
  
  microwave(buttons[1], )

  return 1
}

const calcAllCombinations = () => {
  const results = new Set<number>([0])
  let n = 0
  
  for (let i = 1; i < 9; i++) {
    calcAgainst
  }

  return [...results].reduce((acc, n) => acc + n, 0) 
}

console.log(calcAllCombinations)

