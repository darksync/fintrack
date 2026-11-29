import { formatBRL } from './currency'

export function buildInsight(income, expenses) {
  if (income === 0 && expenses === 0) {
    return 'Nenhuma movimentação registrada neste mês.'
  }
  const balance = income - expenses
  if (balance >= 0) {
    return `Você ganhou ${formatBRL(income)}. Para cobrir tudo precisa de ${formatBRL(expenses)}. Sobram ${formatBRL(balance)} ✓`
  }
  return `Você ganhou ${formatBRL(income)}. Seus gastos somam ${formatBRL(expenses)}. Faltam ${formatBRL(Math.abs(balance))} para cobrir tudo ✗`
}
