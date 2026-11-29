import { buildInsight } from '../utils/insight'

export default function InsightPhrase({ income, expenses }) {
  const phrase = buildInsight(income, expenses)
  return (
    <div className="mt-3 rounded-lg px-3 py-2.5 text-xs text-white/75" style={{ background: 'rgba(255,255,255,0.06)' }}>
      {phrase}
    </div>
  )
}
