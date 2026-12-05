import { getReductionMeasures } from '../lib/reductionMeasures.js'

// Static, curated reduction measures (src/lib/reductionMeasures.js) for
// whichever categories currently carry the most emissions — not a tracked
// target/progress system, just a starting point for "what do I do about
// this."
export default function ActionCenter({ results }) {
  const byCategory = new Map()
  for (const r of results) {
    if (r.result_tco2e == null || !r.category) continue
    byCategory.set(r.category, (byCategory.get(r.category) ?? 0) + r.result_tco2e)
  }
  const total = [...byCategory.values()].reduce((a, b) => a + b, 0)
  const top = [...byCategory.entries()].sort(([, a], [, b]) => b - a).slice(0, 3)

  return (
    <div className="card space-y-4">
      <h2 className="font-serif text-lg font-semibold text-ink">Action center</h2>
      {top.length === 0 ? (
        <p className="text-sm text-slate">Reduction measures will appear here once you have calculated Results.</p>
      ) : (
        <>
          <p className="text-xs text-slate">
            Your highest-emitting categories, with standard reduction measures to consider first.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {top.map(([category, value]) => {
              const pct = total > 0 ? Math.round((value / total) * 100) : 0
              return (
                <div key={category} className="rounded-md border border-line p-3">
                  <p className="text-sm font-semibold text-ink">{category}</p>
                  <p className="data-face text-xs text-accent">
                    {value.toFixed(2)} tCO2eq · {pct}% of total
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate">
                    {getReductionMeasures(category).map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
