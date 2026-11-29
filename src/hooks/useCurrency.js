import { useState } from 'react'

export const CURRENCIES = [
  { code: 'BRL', label: 'R$ Real', locale: 'pt-BR' },
  { code: 'USD', label: '$ Dólar', locale: 'en-US' },
  { code: 'EUR', label: '€ Euro', locale: 'de-DE' },
  { code: 'ARS', label: '$ Peso Arg.', locale: 'es-AR' },
]

export function useCurrency() {
  const [currency, setCurrencyState] = useState(
    () => localStorage.getItem('fintrack_currency') || 'BRL'
  )

  const setCurrency = (code) => {
    localStorage.setItem('fintrack_currency', code)
    setCurrencyState(code)
  }

  return { currency, setCurrency }
}
