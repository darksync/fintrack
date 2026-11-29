const LOCALES = { BRL: 'pt-BR', USD: 'en-US', EUR: 'de-DE', ARS: 'es-AR' }

export function formatAmount(value, currency = 'BRL') {
  const locale = LOCALES[currency] || 'pt-BR'
  return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2 }).format(value ?? 0)
}

export function formatBRL(value) {
  return formatAmount(value, 'BRL')
}
