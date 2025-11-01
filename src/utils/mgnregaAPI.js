// src/utils/mnregaAPI.js
import localData from '../data/mgnrega.json'
import statesDistricts from '../data/states_districts.json'

// deterministic pseudo-random generator to synthesize reproducible numbers
function mulberry32(a) {
  return function() {
    var t = a += 0x6D2B79F5
    t = Math.imul(t ^ t >>> 15, t | 1)
    t ^= t + Math.imul(t ^ t >>> 7, t | 61)
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

function synthesizeReport(state, district) {
  // seed from names
  let seed = 0
  const s = (state + '|' + district).split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)
  const rnd = mulberry32(s)
  const workers = Math.floor(20000 + rnd() * 180000) // 20k - 200k
  const households = Math.floor(Math.max(5000, workers * (0.25 + rnd() * 0.45))) // plausible
  const avg_wage = Math.floor(150 + Math.round(rnd() * 150)) // 150 - 300
  const avg_days = parseFloat((5 + rnd() * 16).toFixed(1)) // 5 - 21
  const last_year = Math.floor(workers * (6 + Math.round(rnd() * 12))) // rough scale

  // produce 8 months of history
  const history = []
  const months = 8
  let baseWorkers = Math.floor(workers * 0.85)
  for (let i = 0; i < months; i++) {
    const monthWorkers = Math.floor(baseWorkers + rnd() * (workers * 0.35))
    const monthWage = Math.floor(avg_wage + (rnd() - 0.5) * 12)
    const monthDays = parseFloat((avg_days + (rnd() - 0.5) * 2.6).toFixed(1))
    const monthLabel = `2025-${String(1 + i).padStart(2, '0')}`
    history.push({ month: monthLabel, workers: monthWorkers, avg_wage: monthWage, days: Math.max(1, parseFloat(monthDays.toFixed(1))) })
  }

  return {
    state, district,
    workers_total_current_month: workers,
    households_total_current_month: households,
    average_wage: avg_wage,
    avg_days_per_household: avg_days,
    work_given_last_year: last_year,
    history
  }
}

export async function fetchDistrictReport(stateName, districtName) {
  try {
    const recs = Array.isArray(localData.records) ? localData.records : []
    const found = recs.find(r =>
      String(r.state || '').trim().toLowerCase() === String(stateName || '').trim().toLowerCase() &&
      String(r.district || '').trim().toLowerCase() === String(districtName || '').trim().toLowerCase()
    )
    if (found) return { source: 'local', data: found }

    // Not found – synthesize using deterministic method
    // verify state/district exist in statesDistricts
    const exists = (statesDistricts.states || []).some(s =>
      s.state === stateName && (s.districts || []).includes(districtName)
    )
    if (exists) {
      const synthetic = synthesizeReport(stateName, districtName)
      return { source: 'synthesized', data: synthetic }
    }

    return { source: 'none', data: { state: stateName, district: districtName, message: 'District not found in states list.', history: [] } }
  } catch (e) {
    console.error('fetchDistrictReport error', e)
    return { source: 'error', data: null }
  }
}
