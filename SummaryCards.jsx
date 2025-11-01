import React from "react";

function Explain({ label, text }) {
  return <div style={{marginTop:8, color:"var(--muted)", fontSize:13}}><strong>{label}</strong> {text}</div>;
}

export default function SummaryCards({ data, lang = "hi" }) {
  if (!data) return null;

  const km = data.key_metrics || {};
  return (
    <div>
      <div className="card" style={{display:"flex",flexDirection:"column",gap:12}}>
        <h2>{lang==="hi" ? `${data.district_name} — सारांश` : `${data.district_name} — Summary`}</h2>
        <p className="kv">{lang==="hi"
          ? "नीचे जिले के प्रदर्शन के मुख्य संकेतक दिए गए हैं। प्रत्येक कार्ड के नीचे छोटा विवरण पढ़कर समझें कि वह मेट्रिक क्या मापता है।"
          : "Below are key performance indicators for the district. Read the small descriptions to understand what each metric measures."}
        </p>

        <div className="stats-grid">
          <div className="stat">
            <h4>{lang==="hi" ? "रोजगार दर" : "Employment Rate"}</h4>
            <div className="value">{km.employment_rate ?? "--"}%</div>
            <div className="kv" style={{marginTop:8}}>
              {lang==="hi"
                ? "कितने प्रतिशत परिवारों को काम की माँग करने पर वास्तव में काम मिला। उच्च बेहतर।"
                : "Percentage of households who demanded work and received work. Higher is better."}
            </div>
          </div>

          <div className="stat">
            <h4>{lang==="hi" ? "औसत दिन प्रति परिवार" : "Avg. Days per Household"}</h4>
            <div className="value">{km.days_per_household ?? "--"}</div>
            <div className="kv" style={{marginTop:8}}>
              {lang==="hi"
                ? "प्रति परिवार औसत कितने कार्य दिवस दिए गए — जितना अधिक उतना बेहतर।"
                : "Average number of days of employment provided per household."}
            </div>
          </div>

          <div className="stat">
            <h4>{lang==="hi" ? "महिला भागीदारी" : "Women Participation"}</h4>
            <div className="value">{km.women_participation ?? "--"}%</div>
            <div className="kv" style={{marginTop:8}}>
              {lang==="hi"
                ? "कुल व्यक्ति-दिनों में से महिलाओं का हिस्सा — लैंगिक समावेशन के लिए महत्वपूर्ण।"
                : "Share of women in total person-days — important for gender inclusion."}
            </div>
          </div>

          <div className="stat">
            <h4>{lang==="hi" ? "व्यय उपयोग" : "Expenditure Utilization"}</h4>
            <div className="value">{km.expenditure_utilization ?? "--"}%</div>
            <div className="kv" style={{marginTop:8}}>
              {lang==="hi"
                ? "अवंटित फंड का कितने प्रतिशत का उपयोग हुआ — वित्तीय क्रियान्वयन का संकेत।"
                : "Percentage of allocated funds that were utilized — indicates financial execution."}
            </div>
          </div>
        </div>

        <Explain label={lang==="hi" ? "महत्वपूर्ण" : "Note:"} text={lang==="hi" ? "यह एक डेमो रिपोर्ट है और वास्तविक डेटा स्थानीय प्रशासन/ data.gov.in से भिन्न हो सकता है।" : "This is a demo report. Real figures may differ from local administration/data.gov.in."} />
      </div>
    </div>
  );
}
