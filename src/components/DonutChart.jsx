// Scope 1/2/3 donut (replaces the earlier plain pie — same idea, a hole in
// the middle for the running total, and real SVG slices so each one is a
// genuine click target, not just a CSS background). Never color-only: every
// slice is also named and valued in the legend list beside it.
function polarToCartesian(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }
}

function ringSlicePath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  const startOuter = polarToCartesian(cx, cy, rOuter, endAngle)
  const endOuter = polarToCartesian(cx, cy, rOuter, startAngle)
  const startInner = polarToCartesian(cx, cy, rInner, startAngle)
  const endInner = polarToCartesian(cx, cy, rInner, endAngle)
  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${endOuter.x} ${endOuter.y}`,
    `L ${startInner.x} ${startInner.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 1 ${endInner.x} ${endInner.y}`,
    'Z',
  ].join(' ')
}

export default function DonutChart({ data, onSliceClick }) {
  const total = data.reduce((sum, d) => sum + d.value, 0)

  let angle = 0
  const slices = data
    .filter((d) => d.value > 0)
    .map((d) => {
      const sweep = (d.value / total) * 359.999
      const slice = { ...d, start: angle, end: angle + sweep }
      angle += sweep
      return slice
    })

  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative h-44 w-44 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {total > 0 ? (
            slices.map((s) => (
              <path
                key={s.scope}
                d={ringSlicePath(50, 50, 48, 30, s.start, s.end)}
                fill={s.color}
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => onSliceClick?.(s.scope)}
              >
                <title>{`${s.scope}: ${s.value.toFixed(2)} tCO2eq`}</title>
              </path>
            ))
          ) : (
            <circle cx="50" cy="50" r="48" fill="var(--border)" />
          )}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="data-face text-lg font-semibold text-ink">{total.toFixed(1)}</span>
          <span className="text-[10px] uppercase tracking-wide text-slate">tCO2eq</span>
        </div>
      </div>
      <ul className="space-y-2">
        {data.map((d) => {
          const pct = total > 0 ? ((d.value / total) * 100).toFixed(0) : '0'
          return (
            <li key={d.scope}>
              <button
                type="button"
                className="flex items-center gap-2 text-sm"
                onClick={() => onSliceClick?.(d.scope)}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: d.color }} aria-hidden="true" />
                <span className="font-medium text-ink underline-offset-2 hover:underline">{d.scope}</span>
                <span className="data-face text-slate">
                  {d.value.toFixed(2)} tCO2eq ({pct}%)
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
