// src/components/LineChart.jsx
import React, { useMemo, useState } from 'react'


export default function LineChart({ history = [], lang }) {
  const [hover, setHover] = useState(null) // {x,y,index}

  if (!history || history.length === 0) {
    return <div className="hint">{lang === 'hi' ? 'पिछला डेटा उपलब्ध नहीं है।' : 'No historical data available.'}</div>
  }

  // create datasets
  const months = history.map(h => h.month)
  const days = history.map(h => Number(h.days || 0))
  const workers = history.map(h => Number(h.workers || 0))
  const wages = history.map(h => Number(h.avg_wage || 0))

  // scales
  const maxDays = Math.max(...days) || 10
  const maxWorkers = Math.max(...workers) || 1
  const maxWages = Math.max(...wages) || 1

  const W = 920, H = 280, pad = {left:60, right:20, top:24, bottom:46}
  const innerW = W - pad.left - pad.right
  const innerH = H - pad.top - pad.bottom

  const x = i => pad.left + (i / (months.length - 1)) * innerW
  const yDays = v => pad.top + innerH - (v / maxDays) * innerH
  const yWorkers = v => pad.top + innerH - (v / maxWorkers) * innerH
  const yWage = v => pad.top + innerH - (v / maxWages) * innerH

  // path generation
  const pathDays = days.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${yDays(d)}`).join(' ')
  const pathWorkers = workers.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${yWorkers(d)}`).join(' ')
  const pathWages = wages.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${yWage(d)}`).join(' ')

  // tooltip position
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const mouseX = e.clientX - rect.left
    // find closest index
    let bestIdx = 0
    let bestDist = Infinity
    for (let i = 0; i < months.length; i++) {
      const dx = Math.abs(x(i) - mouseX)
      if (dx < bestDist) { bestDist = dx; bestIdx = i }
    }
    setHover({ index: bestIdx, x: x(bestIdx), y: yDays(days[bestIdx]) })
  }

  return (
    <div className="chart-panel" style={{overflow:'hidden', borderRadius:12}}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="300" onMouseMove={handleMove} onMouseLeave={() => setHover(null)} role="img" aria-label={lang === 'hi' ? 'रुझान चार्ट' : 'Trend chart'}>
        <defs>
          <linearGradient id="gradDays" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#fff4e6" stopOpacity="0.95"/>
            <stop offset="100%" stopColor="#fff4e6" stopOpacity="0.06"/>
          </linearGradient>
          <linearGradient id="gradWorkers" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#e6f7ff" stopOpacity="0.95"/>
            <stop offset="100%" stopColor="#e6f7ff" stopOpacity="0.06"/>
          </linearGradient>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.07"/>
          </filter>
        </defs>

        {/* grid lines (horizontal) */}
        {[0,0.25,0.5,0.75,1].map((t,i) => {
          const yy = pad.top + t * innerH
          return <line key={i} x1={pad.left} x2={W - pad.right} y1={yy} y2={yy} stroke="#f0f0f0"/>
        })}

        {/* area for days */}
        <path d={`${pathDays} L ${x(months.length-1)} ${pad.top+innerH} L ${pad.left} ${pad.top+innerH} Z`} fill="url(#gradDays)" stroke="none" />

        {/* stylized worker line */}
        <path d={pathWorkers} fill="none" stroke="#0057b7" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" filter="url(#shadow)" style={{transition:'all 0.4s ease'}} />

        {/* days line (accent saffron) */}
        <path d={pathDays} fill="none" stroke="#ff9933" strokeWidth="3" strokeDasharray="6 2" strokeLinecap="round" />

        {/* wages line (subtle) */}
        <path d={pathWages} fill="none" stroke="#17a2b8" strokeWidth="2" strokeOpacity="0.9" strokeLinecap="round" />

        {/* markers with colored symbols */}
        {months.map((m, i) => {
          const cx = x(i)
          const cyDays = yDays(days[i])
          const cyWorkers = yWorkers(workers[i])
          const cyWage = yWage(wages[i])
          return (
            <g key={i}>
              {/* worker circle */}
              <circle cx={cx} cy={cyWorkers} r={6} fill="#0057b7" stroke="#fff" strokeWidth="1.5"/>
              {/* day diamond */}
              <rect x={cx-5} y={cyDays-5} width="10" height="10" transform={`rotate(45 ${cx} ${cyDays})`} fill="#ff9933" stroke="#fff" strokeWidth="1"/>
              {/* wage square */}
              <rect x={cx-4} y={cyWage-4} width="8" height="8" fill="#17a2b8" stroke="#fff"/>
            </g>
          )
        })}

        {/* x axis labels */}
        {months.map((m,i) => <text key={i} x={x(i)} y={H - 10} textAnchor="middle" fontSize="11" fill="#333">{m}</text>)}

        {/* y left label */}
        <text x={10} y={pad.top+12} fontSize="12" fill="#444">{Math.ceil(maxDays)}</text>
        <text x={10} y={pad.top+innerH} fontSize="12" fill="#444">{0}</text>

        {/* legend */}
        <g transform={`translate(${W - pad.right - 190}, ${pad.top})`}>
          <rect x={0} y={-8} width={190} height={72} rx={8} fill="#fff" stroke="#f0f0f0"/>
          <g transform="translate(10,2)">
            <circle cx={8} cy={8} r={6} fill="#0057b7"/><text x={22} y={12} fontSize="12" fill="#222">{lang === 'hi' ? 'कर्मी (Workers)' : 'Workers'}</text>
            <rect x={0} y={24} width={12} height={12} transform={`rotate(45 ${6} ${30})`} fill="#ff9933"/><text x={22} y={34} fontSize="12" fill="#222">{lang === 'hi' ? 'दिन (Avg days)' : 'Avg days'}</text>
            <rect x={0} y={44} width={10} height={10} fill="#17a2b8"/><text x={22} y={52} fontSize="12" fill="#222">{lang === 'hi' ? 'मजदूरी (Avg wage)' : 'Avg wage'}</text>
          </g>
        </g>

        {/* interactive hover tooltip */}
        {hover && (
          <g>
            <rect x={hover.x + 10} y={hover.y - 44} rx={6} ry={6} width="200" height="56" fill="#222" opacity="0.92" />
            <text x={hover.x + 20} y={hover.y - 24} fontSize="12" fill="#fff"> {months[hover.index]} </text>
            <text x={hover.x + 20} y={hover.y - 8} fontSize="12" fill="#fff"> {`Days: ${days[hover.index]}`} </text>
            <text x={hover.x + 20} y={hover.y + 8} fontSize="12" fill="#fff"> {`Workers: ${workers[hover.index].toLocaleString()}`} </text>
          </g>
        )}
      </svg>

      {/* descriptive legends below chart */}
      <div style={{display:'flex',gap:12,marginTop:10,alignItems:'center',flexWrap:'wrap'}}>
        <div style={{background:'#fff4e6',padding:8,borderRadius:8,border:'1px solid #ffe6cc'}}> <strong>{lang==='hi'?'दिन':'Days'}</strong> — {lang==='hi'?'प्रति परिवार औसत कार्य दिवस':'Average work days per household'} </div>
        <div style={{background:'#e6f7ff',padding:8,borderRadius:8,border:'1px solid #d6eefc'}}> <strong>{lang==='hi'?'कर्मी':'Workers'}</strong> — {lang==='hi'?'कुल काम पर लगे श्रमिक':'Total workers engaged'} </div>
        <div style={{background:'#e6fffb',padding:8,borderRadius:8,border:'1px solid #cff3ef'}}> <strong>{lang==='hi'?'मजदूरी':'Avg wage'}</strong> — {lang==='hi'?'माध्य मजदूरी (₹)':'Average wage (₹)'} </div>
      </div>
    </div>
  )
}
