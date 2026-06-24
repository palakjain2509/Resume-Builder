const BADGE_COLORS = [
  { bg: "#ede9ff", text: "#5a4fcf", border: "#c4b8ff" },
  { bg: "#e0f2fe", text: "#0369a1", border: "#7dd3fc" },
  { bg: "#fef3c7", text: "#92400e", border: "#fcd34d" },
  { bg: "#dcfce7", text: "#166534", border: "#86efac" },
  { bg: "#fce7f3", text: "#9d174d", border: "#f9a8d4" },
];

function CertCard({ cert, index, onChange, onRemove }) {
  const color = BADGE_COLORS[index % BADGE_COLORS.length];

  const field = (label, key, placeholder) => (
    <div className="field-group">
      <label className="field-label">{label}</label>
      <input
        type="text"
        className="field-input"
        placeholder={placeholder}
        value={cert[key] || ""}
        onChange={(e) => onChange(index, key, e.target.value)}
      />
    </div>
  );

  return (
    <div className="entry-card">
      <div className="entry-card-header">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 6,
            background: color.bg, border: `1.5px solid ${color.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14,
          }}>🏅</div>
          <span className="entry-card-title">
            {cert.name || `Certification ${index + 1}`}
          </span>
        </div>
        <button className="remove-btn" onClick={() => onRemove(index)} title="Remove">×</button>
      </div>

      {field("Certification Name", "name", "e.g. AWS Certified Developer")}
      {field("Issuing Organization", "issuer", "e.g. Amazon Web Services")}
      <div className="field-row">
        {field("Issue Date", "date", "e.g. Mar 2024")}
        {field("Expiry Date", "expiry", "e.g. Mar 2027 or No Expiry")}
      </div>
      {field("Credential ID / URL (optional)", "credentialId", "e.g. ABC-12345 or https://...")}
    </div>
  );
}

export default function Certifications({ resumeData, setResumeData }) {
  const list = resumeData.certifications || [];

  const handleChange = (i, key, val) => {
    const updated = list.map((c, idx) => idx === i ? { ...c, [key]: val } : c);
    setResumeData({ ...resumeData, certifications: updated });
  };

  const handleAdd = () => {
    setResumeData({
      ...resumeData,
      certifications: [...list, { name: "", issuer: "", date: "", expiry: "", credentialId: "" }],
    });
  };

  const handleRemove = (i) => {
    setResumeData({ ...resumeData, certifications: list.filter((_, idx) => idx !== i) });
  };

  return (
    <>
      <div className="section-title">Certifications</div>
      <p style={{ fontSize: "11.5px", color: "var(--text-3)", marginBottom: "14px", lineHeight: 1.6 }}>
        Add professional certifications, licences, or courses that strengthen your profile.
      </p>
      {list.map((cert, i) => (
        <CertCard key={i} cert={cert} index={i} onChange={handleChange} onRemove={handleRemove} />
      ))}
      <button className="add-btn" onClick={handleAdd}>＋ Add certification</button>
    </>
  );
}
