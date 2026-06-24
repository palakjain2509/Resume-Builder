export default function Summary({ resumeData, setResumeData }) {
  const summary = resumeData.summary || { text: "", tone: "professional" };

  const handleChange = (key, val) => {
    setResumeData({ ...resumeData, summary: { ...summary, [key]: val } });
  };

  const TONES = [
    { id: "professional", label: "Professional" },
    { id: "creative",     label: "Creative"     },
    { id: "technical",    label: "Technical"     },
  ];

  const SUGGESTIONS = [
    "Results-driven professional with X years of experience in...",
    "Passionate about building scalable solutions that...",
    "Detail-oriented specialist with a track record of...",
  ];

  return (
    <>
      <div className="section-title">Career Summary</div>
      <p style={{ fontSize: "11.5px", color: "var(--text-3)", marginBottom: "14px", lineHeight: 1.6 }}>
        A strong 2–4 sentence summary at the top of your resume dramatically increases recruiter attention.
      </p>

      {/* Tone selector */}
      <div className="field-group">
        <label className="field-label">Tone</label>
        <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
          {TONES.map((t) => (
            <button
              key={t.id}
              onClick={() => handleChange("tone", t.id)}
              style={{
                flex: 1,
                padding: "7px 0",
                borderRadius: "var(--radius-sm)",
                border: `1.5px solid ${summary.tone === t.id ? "var(--accent)" : "var(--border)"}`,
                background: summary.tone === t.id ? "rgba(124,110,247,0.14)" : "var(--bg-input)",
                color: summary.tone === t.id ? "var(--accent)" : "var(--text-3)",
                fontSize: "11.5px",
                fontWeight: 600,
                fontFamily: "inherit",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Summary textarea */}
      <div className="field-group">
        <label className="field-label">Your Summary</label>
        <textarea
          className="field-input"
          rows={5}
          placeholder="Write 2–4 sentences about your background, key strengths, and what you bring to the role..."
          value={summary.text}
          onChange={(e) => handleChange("text", e.target.value)}
        />
        <div style={{ fontSize: "10px", color: "var(--text-3)", marginTop: 4, textAlign: "right" }}>
          {summary.text.length} chars · aim for 300–600
        </div>
      </div>

      {/* Suggestions */}
      <div className="section-title" style={{ marginTop: 8 }}>Starter Phrases</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {SUGGESTIONS.map((s, i) => (
          <div
            key={i}
            onClick={() => handleChange("text", summary.text ? summary.text + " " + s : s)}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              padding: "8px 12px",
              fontSize: "11.5px",
              color: "var(--text-2)",
              cursor: "pointer",
              lineHeight: 1.5,
              transition: "border-color 0.15s, color 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--text-1)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-2)"; }}
          >
            ✦ {s}
          </div>
        ))}
      </div>
    </>
  );
}
