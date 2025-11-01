import React from 'react'

export default function Header({ lang, setLang }) {
  return (
    <header className="header container" role="banner" aria-label="Main header">
      <div>
        <div className="title" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden>
            <rect x="1.5" y="1.5" width="21" height="21" rx="5" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <path d="M4 8h16M8 16h8" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span>{lang === 'hi' ? 'हमारी आवाज़ — MGNREGA' : 'Our Voice — MGNREGA'}</span>
        </div>
        <div className="subtitle">{lang === 'hi' ? 'साधारण भाषा में जिला-स्तरीय प्रदर्शन' : 'District-level performance in plain language'}</div>
      </div>

      <div className="controls" aria-hidden>
        <button
          className="lang-btn"
          onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
          title={lang === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
        >
          {lang === 'hi' ? 'English' : 'हिन्दी'}
        </button>
      </div>
    </header>
  )
}
