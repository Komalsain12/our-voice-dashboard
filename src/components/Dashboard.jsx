import React from 'react'
import SummaryCards from './SummaryCards'
import LineChart from './LineChart'

export default function Dashboard({ report, lang }) {
  return (
    <div className="summary" style={{marginTop:12}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
        <div>
          <div className="big">{`${report.district}, ${report.state}`}</div>
          <div className="muted" style={{marginTop:6}}>{report.message || (lang==='hi'?'यह जिला-स्तरीय सारांश है।':'This is the district-level summary.')}</div>
        </div>
      </div>

      <div className="cards" style={{marginTop:12}}>
        <SummaryCards report={report} lang={lang} />
      </div>

      <div style={{marginTop:16}}>
        <h4>{lang==='hi'?'पिछले महीनों का रुझान':'Trend over past months'}</h4>
        <LineChart history={report.history || []} lang={lang} />
      </div>
    </div>
  )
}
