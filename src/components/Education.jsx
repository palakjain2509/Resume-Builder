function EduCard({ edu, index, onChange, onRemove }) {
  const field = (label, key, placeholder) => (
    <div className="field-group">
      <label className="field-label">{label}</label>
      <input
        type="text"
        className="field-input"
        placeholder={placeholder}
        value={edu[key] || ""}
        onChange={(e) => onChange(index, key, e.target.value)}
      />
    </div>
  );

  return (
    <div className="entry-card">
      <div className="entry-card-header">
        <span className="entry-card-title">
          {edu.school || `Institution ${index + 1}`}
        </span>
        <button className="remove-btn" onClick={() => onRemove(index)} title="Remove">×</button>
      </div>
      {field("Institution", "school", "e.g. MIT")}
      {field("Degree & Field", "degree", "e.g. B.Sc. Computer Science")}
      <div className="field-row">
        {field("Start Year", "start", "2019")}
        {field("End / Expected", "end", "2023")}
      </div>
      {field("Notes (optional)", "notes", "GPA, honours, activities...")}
    </div>
  );
}

export default function Education({ resumeData, setResumeData }) {
  const list = resumeData.education;

  const handleChange = (i, key, val) => {
    const updated = list.map((e, idx) => idx === i ? { ...e, [key]: val } : e);
    setResumeData({ ...resumeData, education: updated });
  };

  const handleAdd = () => {
    setResumeData({
      ...resumeData,
      education: [...list, { school: "", degree: "", start: "", end: "", notes: "" }],
    });
  };

  const handleRemove = (i) => {
    setResumeData({ ...resumeData, education: list.filter((_, idx) => idx !== i) });
  };

  return (
    <>
      <div className="section-title">Education</div>
      {list.map((edu, i) => (
        <EduCard key={i} edu={edu} index={i} onChange={handleChange} onRemove={handleRemove} />
      ))}
      <button className="add-btn" onClick={handleAdd}>＋ Add education</button>
    </>
  );
}
