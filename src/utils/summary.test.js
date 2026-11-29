import { describe, expect, test } from 'vitest'
import { calcSummary } from './summary'

const txs = [
  { type: 'income', amount: 3000 },
  { type: 'expense', amount: 500 },
  { type: 'expense', amount: 200 },
]

describe('calcSummary', () => {
  test('income total', () => expect(calcSummary(txs).income).toBe(3000))
  test('expenses total', () => expect(calcSummary(txs).expenses).toBe(700))
  test('balance', () => expect(calcSummary(txs).balance).toBe(2300))
  test('empty array', () => {
    const r = calcSummary([])
    expect(r.income).toBe(0)
    expect(r.expenses).toBe(0)
    expect(r.balance).toBe(0)
  })
  test('only income', () => expect(calcSummary([{ type: 'income', amount: 100 }]).expenses).toBe(0))
  test('only expenses', () => expect(calcSummary([{ type: 'expense', amount: 50 }]).income).toBe(0))
})
