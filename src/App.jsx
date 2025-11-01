import React, { useState, useMemo } from 'react'
import Header from './components/Header'
import DistrictSelector from './components/DistrictSelector'
import Dashboard from './components/Dashboard'
import VoiceAssistant from './components/VoiceAssistant'
import { fetchDistrictReport } from './utils/mgnregaAPI'
import statesDistricts from './data/states_districts.json'

export default function App() {
  const [lang, setLang] = useState('hi')
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)

  const STATES_LIST = useMemo(() => statesDistricts.states || [], [])

  async function handleSelect(state, district) {
    setLoading(true)
    try {
      const res = await fetchDistrictReport(state, district)
      setReport(res.data)
    } catch (e) {
      setReport({ state, district, message: 'Error loading', history: [] })
    } finally {
      setLoading(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function handleReset() {
    setReport(null)
    setLoading(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      <Header lang={lang} setLang={setLang} />
      <main className="container">
        <div className="card-grid">
          <div className="main-card">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <h2 className="large-text">{lang==='hi'?'जिला चुनें':'Select your District'}</h2>
              <div>
                <button className="small secondary" onClick={handleReset}>{lang==='hi'?'रीसेट':'Reset'}</button>
              </div>
            </div>

            <DistrictSelector
              langStrings={{
                select_warning: lang==='hi'?'कृपया राज्य और जिला चुनें':'Please select state and district',
                state_placeholder: lang==='hi'?'राज्य चुनें':'Select State',
                district_placeholder: lang==='hi'?'जिला चुनें':'Select District',
                select_state_label: lang==='hi'?'राज्य':'State',
                select_district_label: lang==='hi'?'जिला':'District',
                view_button: lang==='hi'?'रिपोर्ट देखें':'View Report'
              }}
              onSelect={handleSelect}
              statesList={STATES_LIST}
            />

            {loading && <div className="hint">{lang==='hi'?'डेटा लोड हो रहा है...':'Loading data...'}</div>}
            {!report && !loading && (
              <div className="hero" style={{marginTop:14}}>
                <div style={{fontSize:20,fontWeight:800}}>{lang==='hi'?'हमारी आवाज़':'Our Voice'}</div>
                <div style={{marginTop:8}} className="hint">{lang==='hi'?'सबसे आसान तरीके से अपने जिले का प्रदर्शन समझें।':'Understand your district performance in plain language.'}</div>
              </div>
            )}

            {report && !loading && (
              <Dashboard report={report} lang={lang} />
            )}
          </div>

          <aside className="side-card">
            <VoiceAssistant report={report} lang={lang} />
            <div style={{marginTop:12}}>
              <h4>{lang==='hi'?'हमारा उद्देश्य':'Our Goal'}</h4>
              <p className="hint">{lang==='hi'?'सरल भाषा, बड़ी टाइप और वॉइस मदद — ग्रामीण नागरिकों के लिए।':'Simple language, big type and voice help — for rural citizens.'}</p>
            </div>
          </aside>
        </div>

        <div className="footer">{lang==='hi'?'डेटा स्रोत: data.gov.in (fallback local JSON)':'Data source: data.gov.in (fallback local JSON)'}</div>
      </main>
    </div>
  )
}
