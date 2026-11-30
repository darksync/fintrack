import { formatAmount } from './currency'

export function generateInsights({ income, expenses, transactions, categories, currency = 'BRL', prevExpenses = null }) {
  const insights = []
  const fmt = (v) => formatAmount(v, currency)
  const balance = income - expenses
  const savingsRate = income > 0 ? ((balance / income) * 100) : 0

  if (income === 0 && expenses === 0) {
    insights.push({
      type: 'neutral',
      icon: '📋',
      title: 'Nenhuma movimentação',
      message: 'Registre suas receitas e gastos para ver uma análise personalizada do seu mês.',
    })
    return insights
  }

  // Comparativo com mês anterior
  if (prevExpenses !== null && prevExpenses > 0 && expenses > 0) {
    const diff = ((expenses - prevExpenses) / prevExpenses) * 100
    if (diff <= -10) {
      insights.push({
        type: 'success',
        icon: '🎉',
        title: 'Menos que o mês passado!',
        message: `Parabéns! Você gastou ${Math.abs(diff).toFixed(0)}% menos que no mês passado (${fmt(prevExpenses - expenses)} a menos). Continue assim!`,
      })
    } else if (diff >= 20) {
      insights.push({
        type: 'warning',
        icon: '📈',
        title: 'Gastos aumentaram',
        message: `Seus gastos subiram ${diff.toFixed(0)}% em relação ao mês passado (${fmt(expenses - prevExpenses)} a mais). Vale verificar o que mudou.`,
      })
    } else if (diff > 0) {
      insights.push({
        type: 'neutral',
        icon: '📊',
        title: 'Gastos estáveis',
        message: `Seus gastos ficaram ${diff.toFixed(0)}% acima do mês passado — dentro de uma variação normal.`,
      })
    } else {
      insights.push({
        type: 'success',
        icon: '👍',
        title: 'Gastos controlados',
        message: `Você gastou ${Math.abs(diff).toFixed(0)}% menos que no mês passado. Bom trabalho mantendo o controle!`,
      })
    }
  }

  // Saldo negativo
  if (balance < 0) {
    insights.push({
      type: 'danger',
      icon: '🚨',
      title: 'Gastos acima da renda',
      message: `Você está gastando ${fmt(Math.abs(balance))} a mais do que ganha. Revise seus gastos antes que a situação piore.`,
    })
  }

  // Sem receita registrada mas com gastos
  if (income === 0 && expenses > 0) {
    insights.push({
      type: 'warning',
      icon: '💡',
      title: 'Receita não registrada',
      message: 'Você tem gastos registrados mas nenhuma receita. Lembre de adicionar seu salário ou outras entradas.',
    })
  }

  // Taxa de poupança
  if (income > 0) {
    if (savingsRate >= 30) {
      insights.push({
        type: 'success',
        icon: '🏆',
        title: 'Poupança excelente!',
        message: `Você está guardando ${savingsRate.toFixed(0)}% da sua renda (${fmt(balance)}). Continue assim — você está construindo uma reserva sólida.`,
      })
    } else if (savingsRate >= 10) {
      insights.push({
        type: 'success',
        icon: '✅',
        title: 'Boa poupança',
        message: `Você poupou ${savingsRate.toFixed(0)}% da renda este mês (${fmt(balance)}). O ideal é chegar a 20% — tente reduzir um pequeno gasto por semana.`,
      })
    } else if (savingsRate > 0) {
      insights.push({
        type: 'warning',
        icon: '⚠️',
        title: 'Poupança baixa',
        message: `Você está guardando apenas ${savingsRate.toFixed(0)}% da sua renda. Especialistas recomendam pelo menos 10-20%. Pequenos cortes fazem diferença.`,
      })
    }
  }

  // Análise por categoria
  if (expenses > 0) {
    const catMap = Object.fromEntries(categories.map(c => [c.id, c]))
    const grouped = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.categoryId] = (acc[t.categoryId] || 0) + t.amount
        return acc
      }, {})

    const sorted = Object.entries(grouped)
      .map(([id, value]) => ({ name: catMap[id]?.name ?? 'Outros', value, pct: (value / expenses) * 100 }))
      .sort((a, b) => b.value - a.value)

    // Categoria dominante
    if (sorted.length > 0 && sorted[0].pct > 50) {
      insights.push({
        type: 'warning',
        icon: '🔍',
        title: `${sorted[0].name} domina seus gastos`,
        message: `${sorted[0].pct.toFixed(0)}% dos seus gastos (${fmt(sorted[0].value)}) foram em ${sorted[0].name}. Vale revisar se todos eram necessários.`,
      })
    }

    // Dicas por categoria principal
    const topName = sorted[0]?.name?.toLowerCase() ?? ''
    if (topName.includes('lazer') || topName.includes('entrete')) {
      insights.push({
        type: 'tip',
        icon: '🎮',
        title: 'Lazer em alta',
        message: `Lazer representa ${sorted[0].pct.toFixed(0)}% dos seus gastos. Que tal definir um limite mensal pra essa categoria?`,
      })
    } else if (topName.includes('aliment') || topName.includes('comida') || topName.includes('restaur')) {
      insights.push({
        type: 'tip',
        icon: '🍽️',
        title: 'Dica de alimentação',
        message: `Alimentação é seu maior gasto (${fmt(sorted[0].value)}). Cozinhar em casa pode reduzir esse custo em até 40%.`,
      })
    } else if (topName.includes('transport') || topName.includes('uber') || topName.includes('carro')) {
      insights.push({
        type: 'tip',
        icon: '🚗',
        title: 'Transporte no radar',
        message: `Você gastou ${fmt(sorted[0].value)} em transporte. Planejar rotas ou usar transporte público em alguns dias pode ajudar.`,
      })
    } else if (topName.includes('moradia') || topName.includes('aluguel')) {
      if (income > 0 && sorted[0].pct > 35) {
        insights.push({
          type: 'warning',
          icon: '🏠',
          title: 'Moradia acima do recomendado',
          message: `Moradia consome ${sorted[0].pct.toFixed(0)}% da sua renda. O ideal é até 30%. Considere dividir custos ou renegociar.`,
        })
      }
    }

    // Gastos concentrados em poucas categorias
    if (sorted.length >= 2 && sorted[0].pct + sorted[1].pct > 80) {
      insights.push({
        type: 'tip',
        icon: '📊',
        title: 'Gastos muito concentrados',
        message: `${sorted[0].name} e ${sorted[1].name} representam ${(sorted[0].pct + sorted[1].pct).toFixed(0)}% dos seus gastos. Diversificar o orçamento traz mais controle.`,
      })
    }

    // Muitas transações pequenas
    const smallTx = transactions.filter(t => t.type === 'expense' && t.amount < 20)
    if (smallTx.length >= 5) {
      const smallTotal = smallTx.reduce((s, t) => s + t.amount, 0)
      insights.push({
        type: 'tip',
        icon: '☕',
        title: 'Gastos pequenos somam',
        message: `Você tem ${smallTx.length} gastos abaixo de ${fmt(20)} que somam ${fmt(smallTotal)}. Os "pequeninhos" costumam passar despercebidos mas pesam no final do mês.`,
      })
    }
  }

  return insights
}
