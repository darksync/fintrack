import { useState } from 'react'
import Layout from '../components/Layout'
import MonthNav from '../components/MonthNav'

export default function Dashboard() {
  const today = new Date()
  const [current, setCurrent] = useState({
    year: today.getFullYear(),
    month: today.getMonth(),
  })

  return (
    <Layout>
      <div className="bg-[#1a1a2e] -mx-4 px-4 pb-6">
        <MonthNav
          year={current.year}
          month={current.month}
          onChange={(y, m) => setCurrent({ year: y, month: m })}
        />
      </div>
    </Layout>
  )
}
