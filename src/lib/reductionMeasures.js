// Static, curated reduction/mitigation measures per category (Home's Action
// Center) — a frontend dictionary, same pattern as labels.js/tooltips.js.
// Not tied to any tracked target or schema; just standard starting points
// for whichever categories currently carry the most emissions.
export const REDUCTION_MEASURES = {
  'Stationary Combustion': [
    'Switch to high-efficiency boilers or heat pumps',
    'Improve insulation to cut heating/cooling load',
  ],
  'Mobile Combustion': [
    'Transition fleet vehicles to electric or hybrid',
    'Optimize delivery routes to cut fuel use',
  ],
  'Refrigerants & Fugitive': [
    'Move to low-GWP refrigerants',
    'Tighten leak-detection and maintenance schedules',
  ],
  'Enteric Fermentation (FLAG)': [
    'Adjust feed composition to reduce methane yield',
    'Explore feed additives shown to cut enteric emissions',
  ],
  'Manure Management (FLAG)': [
    'Install anaerobic digesters to capture methane',
    'Improve manure storage covers',
  ],
  'Purchased Electricity': [
    'Switch to a renewable electricity tariff or PPA',
    'Invest in on-site solar',
  ],
  'Purchased Goods & Services': [
    'Favor lower-carbon suppliers where available',
    'Set supplier emissions-reporting requirements',
  ],
  Packaging: [
    'Reduce packaging weight or switch to recycled content',
    'Use mono-material packaging to improve recyclability',
  ],
  Waste: [
    'Increase waste diversion from landfill',
    'Separate organic waste for composting or anaerobic digestion',
  ],
  'Feed Production (FLAG)': [
    'Source feed with a lower land-use footprint',
    'Increase use of locally-grown feed to cut transport',
  ],
  'Land Use Change (FLAG)': [
    'Avoid further land conversion',
    'Restore degraded pasture to sequester carbon',
  ],
}

export const DEFAULT_MEASURES = ['Review this category with your sustainability team for reduction options.']

export function getReductionMeasures(category) {
  return REDUCTION_MEASURES[category] ?? DEFAULT_MEASURES
}
