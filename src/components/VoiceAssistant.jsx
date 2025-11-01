import React, { useState, useEffect } from "react";

export default function VoiceAssistant({ report, lang = "hi", setIsSpeaking }) {
  const [speaking, setSpeaking] = useState(false);
  const [voicesReady, setVoicesReady] = useState(false);

  useEffect(() => {
    // Fix: Wait for voices to load before enabling buttons
    const handleVoices = () => {
      const all = window.speechSynthesis.getVoices();
      if (all.length > 0) setVoicesReady(true);
    };

    handleVoices();
    window.speechSynthesis.onvoiceschanged = handleVoices;
  }, []);

  if (!report) {
    return (
      <div className="card voice-card">
        <h3>{lang === "hi" ? "🎤 वॉयस सहायक" : "🎤 Voice Assistant"}</h3>
        <p className="kv">
          {lang === "hi"
            ? "राज्य और जिला चुनने के बाद रिपोर्ट सुनें।"
            : "Select state and district to enable voice."}
        </p>
      </div>
    );
  }

  const buildText = (l) => {
    if (l === "hi") {
      return `यह ${report.state} राज्य के ${report.district} जिले की मनरेगा रिपोर्ट है।
      इस महीने कुल ${report.households_total_current_month ?? "जानकारी नहीं"} परिवारों को रोजगार मिला।
      ${report.workers_total_current_month ?? "जानकारी नहीं"} मज़दूरों ने काम किया।
      औसतन प्रति परिवार ${report.avg_days_per_household ?? "जानकारी नहीं"} कार्य दिवस दिए गए।
      औसत मज़दूरी ${report.average_wage ?? "जानकारी नहीं"} रुपये रही।
      पिछले वर्ष कुल ${report.work_given_last_year ?? "जानकारी नहीं"} कार्य दिए गए।`;
    } else {
      return `Here is the MGNREGA report for district ${report.district} in ${report.state}.
      This month ${report.households_total_current_month ?? "not available"} households received work.
      ${report.workers_total_current_month ?? "not available"} workers participated.
      The average number of workdays per household was ${report.avg_days_per_household ?? "not available"}.
      The average wage was ${report.average_wage ?? "not available"} rupees.
      Last year ${report.work_given_last_year ?? "not available"} works were provided.`;
    }
  };

  const pickVoice = (languageCode) => {
    const voices = window.speechSynthesis.getVoices();
    const pref = languageCode === "hi" ? ["hi-IN", "hi"] : ["en-IN", "en"];
    for (const p of pref) {
      const v = voices.find((x) =>
        x.lang.toLowerCase().includes(p.toLowerCase())
      );
      if (v) return v;
    }
    return voices[0];
  };

  const startSpeaking = (languageCode) => {
    if (!voicesReady) {
      alert(
        lang === "hi"
          ? "कृपया कुछ सेकंड इंतज़ार करें, आवाज़ें लोड हो रही हैं।"
          : "Please wait a few seconds, voices are loading."
      );
      return;
    }

    const text = buildText(languageCode);
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = languageCode === "hi" ? "hi-IN" : "en-IN";
    utter.voice = pickVoice(languageCode);
    utter.rate = 0.95;

    utter.onstart = () => {
      setSpeaking(true);
      if (setIsSpeaking) setIsSpeaking(true);
    };
    utter.onend = () => {
      setSpeaking(false);
      if (setIsSpeaking) setIsSpeaking(false);
    };
    utter.onerror = () => {
      setSpeaking(false);
      if (setIsSpeaking) setIsSpeaking(false);
    };

    // Force cancel old speech before starting
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
    if (setIsSpeaking) setIsSpeaking(false);
  };

  return (
    <div className="card voice-card" style={{ marginTop: 12 }}>
      <h3>{lang === "hi" ? "🎧 वॉयस रिपोर्ट" : "🎧 Voice Report"}</h3>
      <p className="kv">
        {lang === "hi"
          ? "नीचे दिए गए बटन से पूरी रिपोर्ट सुनें या रोकें।"
          : "Use the buttons below to listen or stop the full report."}
      </p>

      <div className="voice-row">
        <button
          className="btn btn-hindi"
          onClick={() => startSpeaking("hi")}
          disabled={speaking}
        >
          {speaking ? "🔊 ..." : "🔊 हिंदी में सुनें"}
        </button>

        <button
          className="btn btn-english"
          onClick={() => startSpeaking("en")}
          disabled={speaking}
        >
          {speaking ? "🔊 ..." : "🔊 Listen in English"}
        </button>

        <button
          className="btn btn-stop"
          onClick={stopSpeaking}
          disabled={!speaking}
        >
          ⏹ {lang === "hi" ? "रोकें" : "Stop"}
        </button>
      </div>
    </div>
  );
}
