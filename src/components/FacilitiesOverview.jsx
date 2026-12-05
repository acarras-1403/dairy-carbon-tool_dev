import { FACILITIES } from '../data/lookups.js'

const SCOPE_KEYS = ['Scope 1', 'Scope 2', 'Scope 3']

// Org-chart style overview of the reporting boundary — a trunk node for the
// organization, a shared connector, and one card per facility with its own
// Scope 1/2/3 split. No map/geocoding — works with what facility_reporting_
// period and emissions_results already carry.
export default function FacilitiesOverview({ facilityEntries, results, onNavigate }) {
  const byFacility = new Map(
    FACILITIES.map((f) => [f.id, { name: f.name, country: null, scopes: { 'Scope 1': 0, 'Scope 2': 0, 'Scope 3': 0 } }]),
  )

  for (const f of facilityEntries) {
    const entry = byFacility.get(f.facility_id)
    if (entry && !entry.country) entry.country = f.facility_country
  }

  for (const r of results) {
    if (r.result_tco2e == null || !r.activity || !SCOPE_KEYS.includes(r.scope)) continue
    const entry = byFacility.get(r.activity.facility)
    if (entry) entry.scopes[r.scope] += r.result_tco2e
  }

  return (
    <div className="card space-y-4">
      <h2 className="font-serif text-lg font-semibold text-ink">Organizational boundary</h2>
      <p className="text-xs text-slate">
        Reporting boundary: PurePastures Dairy Cooperative — {FACILITIES.length} facilities. Click one to see its detail in Results.
      </p>

      <div className="flex flex-col items-center gap-0">
        <div className="rounded-md border border-line bg-surfaceAlt px-4 py-2 text-sm font-semibold text-ink">
          PurePastures Dairy Cooperative
        </div>
        <div className="h-4 w-px bg-line" aria-hidden="true" />
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[...byFacility.entries()].map(([id, f]) => {
            const total = f.scopes['Scope 1'] + f.scopes['Scope 2'] + f.scopes['Scope 3']
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate('results')}
                className="card space-y-2 p-3 text-left transition hover:bg-accent/5"
              >
                <p className="text-sm font-semibold text-ink">{f.name}</p>
                <p className="text-xs text-slate">{f.country ?? 'No Reporting Unit yet'}</p>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-accent/10">
                  {total > 0 && (
                    <>
                      <div style={{ width: `${(f.scopes['Scope 1'] / total) * 100}%`, backgroundColor: 'var(--scope-1)' }} />
                      <div style={{ width: `${(f.scopes['Scope 2'] / total) * 100}%`, backgroundColor: 'var(--scope-2)' }} />
                      <div style={{ width: `${(f.scopes['Scope 3'] / total) * 100}%`, backgroundColor: 'var(--scope-3)' }} />
                    </>
                  )}
                </div>
                <p className="data-face text-xs text-slate">{total.toFixed(2)} tCO2eq</p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
