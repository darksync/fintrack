import { describe, expect, test } from 'vitest'
import { buildInsight } from './insight'

describe('buildInsight', () => {
  test('surplus', () =>
    expect(buildInsight(4500, 3120)).toBe(
      'Você ganhou R$ 4.500,00. Para cobrir tudo precisa de R$ 3.120,00. Sobram R$ 1.380,00 ✓'
    ))
  test('deficit', () =>
    expect(buildInsight(2000, 2500)).toBe(
      'Você ganhou R$ 2.000,00. Seus gastos somam R$ 2.500,00. Faltam R$ 500,00 para cobrir tudo ✗'
    ))
  test('zero both', () =>
    expect(buildInsight(0, 0)).toBe(
      'Nenhuma movimentação registrada neste mês.'
    ))
  test('exact balance', () =>
    expect(buildInsight(1000, 1000)).toBe(
      'Você ganhou R$ 1.000,00. Para cobrir tudo precisa de R$ 1.000,00. Sobram R$ 0,00 ✓'
    ))
})
