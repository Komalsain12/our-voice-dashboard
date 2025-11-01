import React from 'react'

export default function TrendChart({ report, lang }) {
  const history = report.history || []
  return (
    <div>
      <h4>{lang === 'hi' ? 'पिछले महीनों का रुझान' : 'Trend over past months'}</h4>
      <table className="table">
        <thead>
          <tr>
            <th>{lang === 'hi' ? 'माह' : 'Month'}</th>
            <th>{lang === 'hi' ? 'कर्मचारी' : 'Workers'}</th>
            <th>{lang === 'hi' ? 'औसत मजदूरी' : 'Avg wage'}</th>
            <th>{lang === 'hi' ? 'दिन' : 'Days'}</th>
          </tr>
        </thead>
        <tbody>
          {history.map(h => (
            <tr key={h.month}>
              <td>{h.month}</td>
              <td>{h.workers?.toLocaleString?.() ?? h.workers}</td>
              <td>₹ {h.avg_wage}</td>
              <td>{h.days}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
