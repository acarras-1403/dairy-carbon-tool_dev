// Simplified value-chain staging for Home's diagram — buckets each
// emissions_results row's `category` into Upstream / Your Operations /
// Downstream. This is a presentation simplification, not a new schema
// field: today's data model (CLAUDE.md) only classifies by Scope 1/2/3,
// not by GHG Protocol upstream/downstream category. Any category not
// listed here falls into Operations (the safest default, since most
// non-value-chain activity is operational).
const UPSTREAM_CATEGORIES = new Set(['Purchased Goods & Services', 'Feed Production (FLAG)', 'Land Use Change (FLAG)'])
const DOWNSTREAM_CATEGORIES = new Set(['Packaging', 'Waste'])

export function stageFor(category) {
  if (UPSTREAM_CATEGORIES.has(category)) return 'Upstream'
  if (DOWNSTREAM_CATEGORIES.has(category)) return 'Downstream'
  return 'Operations'
}
