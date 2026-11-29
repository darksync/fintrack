import { describe, expect, test } from 'vitest'
import { formatBRL } from './currency'

describe('formatBRL', () => {
  test('formats integer', () => expect(formatBRL(1000)).toBe('R$ 1.000,00'))
  test('formats decimal', () => expect(formatBRL(1234.56)).toBe('R$ 1.234,56'))
  test('formats zero', () => expect(formatBRL(0)).toBe('R$ 0,00'))
  test('formats small value', () => expect(formatBRL(9.99)).toBe('R$ 9,99'))
})
