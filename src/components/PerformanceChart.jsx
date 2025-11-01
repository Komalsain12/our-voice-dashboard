import React from 'react'

export default function PerformanceChart({ report, lang }) {
  const max = 20
  const days = Math.min(report.avg_days_per_household || 0, max)
  const pct = Math.round((days / max) * 100)
  const color = days >= 13 ? 'var(--green)' : (days >= 10 ? '#f0a500' : '#d9534f')

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>{lang === 'hi' ? 'प्रदर्शन रेटिंग' : 'Performance Rating'}</div>
        <div style={{ fontWeight: 800 }}>{pct}%</div>
      </div>
      <div style={{ height: 20, background: '#f1f1f1', borderRadius: 8, overflow: 'hidden', marginTop: 8 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color }} />
      </div>
    </div>
  )
}
