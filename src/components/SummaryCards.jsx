import React from 'react'

function fmt(n) { if (n == null || n === '') return '-'; return (typeof n === 'number') ? n.toLocaleString() : n }

export default function SummaryCards({ report, lang }) {
  const days = report.avg_days_per_household ?? 0
  let ratingText = lang === 'hi' ? 'औसत' : 'Average'
  let badgeClass = 'badge warn'
  if (days >= 13) { ratingText = lang === 'hi' ? 'उत्कृष्ट' : 'Excellent'; badgeClass = 'badge good' }
  else if (days < 10) { ratingText = lang === 'hi' ? 'बेहतर करें' : 'Needs Improvement'; badgeClass = 'badge bad' }

  return (
    <>
      <div className="stat" style={{ background: 'linear-gradient(180deg,#fffaf7,#fff)' }}>
        <div className="kpi">{fmt(report.workers_total_current_month)}</div>
        <div className="muted">{lang === 'hi' ? 'इस माह कुल श्रमिक' : 'Workers this month'}</div>
      </div>

      <div className="stat" style={{ background: 'linear-gradient(180deg,#f7fff7,#fff)' }}>
        <div className="kpi">{fmt(report.households_total_current_month)}</div>
        <div className="muted">{lang === 'hi' ? 'कुल परिवार' : 'Households this month'}</div>
      </div>

      <div className="stat" style={{ background: 'linear-gradient(180deg,#f7f9ff,#fff)' }}>
        <div className="kpi">₹ {fmt(report.average_wage)}</div>
        <div className="muted">{lang === 'hi' ? 'औसत मजदूरी' : 'Average wage'}</div>
      </div>

      <div className="stat">
        <div className="kpi">{fmt(report.avg_days_per_household)}</div>
        <div className="muted">{lang === 'hi' ? 'प्रति परिवार औसत कार्य दिन' : 'Avg days per household'}</div>
        <div style={{ marginTop: 8 }} className={badgeClass}>{ratingText}</div>
      </div>
    </>
  )
}
