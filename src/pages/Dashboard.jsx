import { useState } from 'react'
import DonutChart from '../components/DonutChart'
import InsightPhrase from '../components/InsightPhrase'
import Layout from '../components/Layout'
import MonthNav from '../components/MonthNav'
import SummaryCards from '../components/SummaryCards'
import { useCategories } from '../hooks/useCategories'
import { useTransactions } from '../hooks/useTransactions'
import { calcSummary } from '../utils/summary'

export default function Dashboard() {
  const today = new Date()
  const [current, setCurrent] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  })

  const { transactions } = useTransactions(current.year, current.month)
  const { categories } = useCategories()
  const { income, expenses, balance } = calcSummary(transactions)

  return (
    <Layout>
      <div className="bg-[#1a1a2e] -mx-4 px-4 pb-6">
        <MonthNav
          year={current.year}
          month={current.month}
          onChange={(y, m) => setCurrent({ year: y, month: m })}
        />
        <SummaryCards income={income} expenses={expenses} balance={balance} />
        <InsightPhrase income={income} expenses={expenses} />
      </div>
      <DonutChart transactions={transactions} categories={categories} />
    </Layout>
  )
}
