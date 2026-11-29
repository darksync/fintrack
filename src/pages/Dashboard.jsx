import { useState } from 'react'
import DonutChart from '../components/DonutChart'
import InsightPhrase from '../components/InsightPhrase'
import Layout from '../components/Layout'
import MonthNav from '../components/MonthNav'
import SummaryCards from '../components/SummaryCards'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import { useCategories } from '../hooks/useCategories'
import { useTransactions } from '../hooks/useTransactions'
import { calcSummary } from '../utils/summary'

export default function Dashboard() {
  const today = new Date()
  const [current, setCurrent] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  })
  const [formOpen, setFormOpen] = useState(false)

  const { transactions, addTransaction } = useTransactions(current.year, current.month)
  const { categories, addCategory } = useCategories()
  const { income, expenses, balance } = calcSummary(transactions)

  const darkSection = (
    <>
      <MonthNav
        year={current.year}
        month={current.month}
        onChange={(y, m) => setCurrent({ year: y, month: m })}
      />
      <SummaryCards income={income} expenses={expenses} balance={balance} />
    </>
  )

  return (
    <Layout darkSection={darkSection}>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '-1rem', marginBottom: '1rem' }}>
        <InsightPhrase income={income} expenses={expenses} />
      </div>

      <DonutChart transactions={transactions} categories={categories} />
      <TransactionList transactions={transactions} categories={categories} />

      <button
        onClick={() => setFormOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-purple-600 text-white rounded-full text-2xl shadow-lg hover:bg-purple-700 transition-colors flex items-center justify-center z-40"
        aria-label="Adicionar transação"
      >
        +
      </button>

      <TransactionForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        categories={categories}
        onAddTransaction={addTransaction}
        onAddCategory={addCategory}
      />
    </Layout>
  )
}
