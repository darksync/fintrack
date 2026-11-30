import { useState } from 'react'
import AIInsights from '../components/AIInsights'
import MonthlyChart from '../components/MonthlyChart'
import CategoryManager from '../components/CategoryManager'
import DealsPanel from '../components/DealsPanel'
import DonutChart from '../components/DonutChart'
import GoalManager from '../components/GoalManager'
import GoalsProgress from '../components/GoalsProgress'
import InsightPhrase from '../components/InsightPhrase'
import Layout from '../components/Layout'
import MonthNav from '../components/MonthNav'
import SummaryCards from '../components/SummaryCards'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import { useCategories } from '../hooks/useCategories'
import { useCurrency } from '../hooks/useCurrency'
import { useGoals } from '../hooks/useGoals'
import { useMonthlyHistory } from '../hooks/useMonthlyHistory'
import { useTransactions } from '../hooks/useTransactions'
import { calcSummary } from '../utils/summary'

export default function Dashboard() {
  const today = new Date()
  const [current, setCurrent] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  })
  const [formOpen, setFormOpen] = useState(false)
  const [editingTx, setEditingTx] = useState(null)
  const [catOpen, setCatOpen] = useState(false)
  const [goalOpen, setGoalOpen] = useState(false)
  const [dealsOpen, setDealsOpen] = useState(false)
  const { currency, setCurrency } = useCurrency()

  const { transactions, addTransaction, deleteTransaction, updateTransaction } = useTransactions(current.year, current.month)
  const { categories, addCategory, deleteCategory, updateCategory } = useCategories()
  const { goals, saveGoal, removeGoal } = useGoals()
  const { income, expenses, balance } = calcSummary(transactions)

  const prevMonth = current.month === 0
    ? { year: current.year - 1, month: 11 }
    : { year: current.year, month: current.month - 1 }
  const { transactions: prevTransactions } = useTransactions(prevMonth.year, prevMonth.month)
  const { expenses: prevExpenses } = calcSummary(prevTransactions)
  const monthlyHistory = useMonthlyHistory(current.year, current.month)

  const darkSection = (
    <>
      <MonthNav
        year={current.year}
        month={current.month}
        onChange={(y, m) => setCurrent({ year: y, month: m })}
      />
      <SummaryCards income={income} expenses={expenses} balance={balance} currency={currency} />
    </>
  )

  return (
    <Layout darkSection={darkSection} currency={currency} onCurrencyChange={setCurrency}>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '-1rem', marginBottom: '1rem' }}>
        <InsightPhrase income={income} expenses={expenses} currency={currency} />
      </div>

      <AIInsights income={income} expenses={expenses} transactions={transactions} categories={categories} currency={currency} prevExpenses={prevExpenses} />
      <GoalsProgress transactions={transactions} categories={categories} goals={goals} currency={currency} onOpenManager={() => setGoalOpen(true)} />
      <MonthlyChart history={monthlyHistory} currency={currency} />
      <DonutChart transactions={transactions} categories={categories} currency={currency} />
      <TransactionList
        transactions={transactions}
        categories={categories}
        currency={currency}
        onDelete={deleteTransaction}
        onEdit={tx => { setEditingTx(tx); setFormOpen(true) }}
      />

      <div style={{ position: 'fixed', bottom: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center', zIndex: 40 }}>
        <button
          onClick={() => setDealsOpen(true)}
          title="Promoções"
          style={{
            width: 40, height: 40, background: 'rgba(124,95,230,0.2)', color: '#a78bfa',
            border: '1px solid rgba(124,95,230,0.4)', borderRadius: '50%',
            fontSize: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          🏷️
        </button>
        <button
          onClick={() => setCatOpen(true)}
          title="Gerenciar categorias"
          style={{
            width: 40, height: 40, background: 'rgba(124,95,230,0.2)', color: '#a78bfa',
            border: '1px solid rgba(124,95,230,0.4)', borderRadius: '50%',
            fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          ⊞
        </button>
        <button
          onClick={() => setFormOpen(true)}
          style={{
            width: 52, height: 52, background: '#7c5fe6', color: '#fff', border: 'none', borderRadius: '50%',
            fontSize: 26, cursor: 'pointer', boxShadow: '0 4px 20px rgba(124,92,230,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          aria-label="Adicionar transação"
        >
          +
        </button>
      </div>

      <DealsPanel open={dealsOpen} onClose={() => setDealsOpen(false)} />

      <CategoryManager
        open={catOpen}
        onClose={() => setCatOpen(false)}
        categories={categories}
        onUpdate={updateCategory}
        onDelete={deleteCategory}
      />

      <GoalManager
        open={goalOpen}
        onClose={() => setGoalOpen(false)}
        categories={categories}
        goals={goals}
        onSave={saveGoal}
        onRemove={removeGoal}
      />

      <TransactionForm
        open={formOpen}
        onClose={() => { setFormOpen(false); setEditingTx(null) }}
        categories={categories}
        onAddTransaction={addTransaction}
        onUpdateTransaction={updateTransaction}
        onAddCategory={addCategory}
        currency={currency}
        editingTx={editingTx}
        defaultYear={current.year}
        defaultMonth={current.month}
      />
    </Layout>
  )
}
