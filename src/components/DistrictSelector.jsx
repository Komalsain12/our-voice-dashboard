import React, { useState, useEffect } from 'react'

export default function DistrictSelector({ langStrings, onSelect, statesList }) {
  const [state, setState] = useState('')
  const [district, setDistrict] = useState('')
  const [filteredDistricts, setFilteredDistricts] = useState([])

  useEffect(() => {
    if (!state) { setFilteredDistricts([]); setDistrict(''); return }
    const s = statesList.find(x => x.state === state)
    setFilteredDistricts(s ? s.districts : [])
    setDistrict('')
  }, [state, statesList])

  function submit() {
    if (!state || !district) return alert(langStrings.select_warning)
    onSelect(state, district)
  }

  return (
    <div>
      <label className="hint">{langStrings.select_state_label}</label>
      <select className="select" value={state} onChange={e => setState(e.target.value)}>
        <option value="">{`-- ${langStrings.state_placeholder} --`}</option>
        {statesList.map(s => <option key={s.state} value={s.state}>{s.state}</option>)}
      </select>

      <label className="hint" style={{marginTop:8}}>{langStrings.select_district_label}</label>
      <select className="select" value={district} onChange={e => setDistrict(e.target.value)}>
        <option value="">{`-- ${langStrings.district_placeholder} --`}</option>
        {filteredDistricts.map(d => <option key={d} value={d}>{d}</option>)}
      </select>

      <div style={{marginTop:12}}>
        <button className="btn" onClick={submit}>{langStrings.view_button}</button>
      </div>
    </div>
  )
}
