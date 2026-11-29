import { addMonths, monthLabel } from '../utils/dates'

export default function MonthNav({ year, month, onChange }) {
  const label = monthLabel(year, month)

  const go = (delta) => {
    const next = addMonths(year, month, delta)
    onChange(next.year, next.month)
  }

  return (
    <div className="flex items-center justify-center gap-4 py-4">
      <button
        onClick={() => go(-1)}
        className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors text-lg leading-none"
        aria-label="Mês anterior"
      >
        ‹
      </button>
      <span className="text-white/90 font-medium min-w-[180px] text-center text-sm">
        {label}
      </span>
      <button
        onClick={() => go(1)}
        className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors text-lg leading-none"
        aria-label="Próximo mês"
      >
        ›
      </button>
    </div>
  )
}
