import { stageFor } from '../lib/valueChainStages.js'

const STAGES = [
  { key: 'Upstream', label: 'Upstream', sub: 'Purchased goods, feed, land use — part of Scope 3' },
  { key: 'Operations', label: 'Your Operations', sub: 'Fuel, electricity, refrigerants — Scope 1 + 2' },
  { key: 'Downstream', label: 'Downstream', sub: 'Packaging, waste — part of Scope 3' },
]

// A simplified upstream -> operations -> downstream flow (see
// lib/valueChainStages.js for the category bucketing and its caveat).
// Clicking a stage jumps to Results for the detail behind it.
export default function ValueChainDiagram({ results, onNavigate }) {
  const totals = { Upstream: 0, Operations: 0, Downstream: 0 }
  for (const r of results) {
    if (r.result_tco2e == null) continue
    totals[stageFor(r.category)] += r.result_tco2e
  }
  const total = totals.Upstream + totals.Operations + totals.Downstream

  return (
    <div className="card space-y-4">
      <h2 className="font-serif text-lg font-semibold text-ink">Value chain</h2>
      <p className="text-xs text-slate">
        A simplified view of where emissions happen along the value chain — click a stage to see its detail in Results.
      </p>
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-stretch">
        {STAGES.map((stage, i) => {
          const value = totals[stage.key]
          const pct = total > 0 ? Math.round((value / total) * 100) : 0
          return (
            <div key={stage.key} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="flex-1 rounded-md border border-line bg-accent/5 p-3 text-left transition hover:bg-accent/10"
              >
                <p className="text-sm font-semibold text-ink">{stage.label}</p>
                <p className="text-[11px] text-slate">{stage.sub}</p>
                <p className="data-face mt-1 text-sm text-accent">
                  {value.toFixed(2)} tCO2eq · {pct}%
                </p>
              </button>
              {i < STAGES.length - 1 && (
                <span className="hidden shrink-0 text-slate sm:block" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
