const LEVELS = [1, 2, 3, 4, 5];

export default function Skills({ resumeData, setResumeData }) {
  const list = resumeData.skills;

  const handleChange = (i, key, val) => {
    const updated = list.map((s, idx) => idx === i ? { ...s, [key]: val } : s);
    setResumeData({ ...resumeData, skills: updated });
  };

  const handleAdd = () => {
    setResumeData({
      ...resumeData,
      skills: [...list, { name: "", level: 3 }],
    });
  };

  const handleRemove = (i) => {
    setResumeData({ ...resumeData, skills: list.filter((_, idx) => idx !== i) });
  };

  return (
    <>
      <div className="section-title">Skills</div>
      <p style={{ fontSize: "11.5px", color: "var(--text-3)", marginBottom: "14px", lineHeight: 1.5 }}>
        Add your skills and set proficiency level using the dots.
      </p>
      {list.map((skill, i) => (
        <div key={i} className="entry-card" style={{ padding: "12px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="text"
              className="field-input"
              placeholder={`Skill ${i + 1} (e.g. React)`}
              value={skill.name}
              onChange={(e) => handleChange(i, "name", e.target.value)}
              style={{ flex: 1 }}
            />
            <div className="level-dots">
              {LEVELS.map((lvl) => (
                <div
                  key={lvl}
                  className={`level-dot ${skill.level >= lvl ? "filled" : ""}`}
                  onClick={() => handleChange(i, "level", lvl)}
                  title={`Level ${lvl}`}
                />
              ))}
            </div>
            <button className="remove-btn" onClick={() => handleRemove(i)} title="Remove">×</button>
          </div>
        </div>
      ))}
      <button className="add-btn" onClick={handleAdd}>＋ Add skill</button>
    </>
  );
}
