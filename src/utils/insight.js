import { formatAmount } from './currency'

export function buildInsight(income, expenses, currency = 'BRL') {
  const fmt = (v) => formatAmount(v, currency)
  if (income === 0 && expenses === 0) {
    return 'Nenhuma movimentação registrada neste mês.'
  }
  const balance = income - expenses
  if (balance >= 0) {
    return `Você ganhou ${fmt(income)}. Para cobrir tudo precisa de ${fmt(expenses)}. Sobram ${fmt(balance)} ✓`
  }
  return `Você ganhou ${fmt(income)}. Seus gastos somam ${fmt(expenses)}. Faltam ${fmt(Math.abs(balance))} para cobrir tudo ✗`
}
