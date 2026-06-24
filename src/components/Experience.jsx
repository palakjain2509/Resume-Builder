import { useId } from "react";

function ExpCard({ exp, index, onChange, onRemove }) {
  const uid = useId();
  const field = (label, key, placeholder, isTextarea = false) => (
    <div className="field-group">
      <label className="field-label">{label}</label>
      {isTextarea ? (
        <textarea
          className="field-input"
          rows={3}
          placeholder={placeholder}
          value={exp[key] || ""}
          onChange={(e) => onChange(index, key, e.target.value)}
        />
      ) : (
        <input
          type="text"
          className="field-input"
          placeholder={placeholder}
          value={exp[key] || ""}
          onChange={(e) => onChange(index, key, e.target.value)}
        />
      )}
    </div>
  );

  return (
    <div className="entry-card">
      <div className="entry-card-header">
        <span className="entry-card-title">
          {exp.title || exp.company ? `${exp.title || "Role"}${exp.company ? ` @ ${exp.company}` : ""}` : `Position ${index + 1}`}
        </span>
        <button className="remove-btn" onClick={() => onRemove(index)} title="Remove">×</button>
      </div>
      {field("Job Title", "title", "e.g. Frontend Developer")}
      {field("Company", "company", "e.g. Acme Inc.")}
      <div className="field-row">
        {field("Start Date", "start", "Jan 2022")}
        {field("End Date", "end", "Present or Dec 2024")}
      </div>
      {field("Description", "desc", "Key responsibilities and achievements...", true)}
    </div>
  );
}

export default function Experience({ resumeData, setResumeData }) {
  const list = resumeData.experience;

  const handleChange = (i, key, val) => {
    const updated = list.map((e, idx) => idx === i ? { ...e, [key]: val } : e);
    setResumeData({ ...resumeData, experience: updated });
  };

  const handleAdd = () => {
    setResumeData({
      ...resumeData,
      experience: [...list, { title: "", company: "", start: "", end: "", desc: "" }],
    });
  };

  const handleRemove = (i) => {
    setResumeData({ ...resumeData, experience: list.filter((_, idx) => idx !== i) });
  };

  return (
    <>
      <div className="section-title">Work Experience</div>
      {list.map((exp, i) => (
        <ExpCard key={i} exp={exp} index={i} onChange={handleChange} onRemove={handleRemove} />
      ))}
      <button className="add-btn" onClick={handleAdd}>＋ Add position</button>
    </>
  );
}
