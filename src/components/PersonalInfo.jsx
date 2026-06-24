function Field({ label, name, value, onChange, type = "text", placeholder = "" }) {
  return (
    <div className="field-group">
      <label className="field-label">{label}</label>
      <input
        type={type}
        className="field-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
      />
    </div>
  );
}

export default function PersonalInfo({ resumeData, setResumeData }) {
  const p = resumeData.personal;

  const handleChange = (key, val) => {
    setResumeData({ ...resumeData, personal: { ...p, [key]: val } });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setResumeData({ ...resumeData, personal: { ...p, photo: url } });
    }
  };

  return (
    <>
      <div className="section-title">Profile Photo</div>
      <div className="photo-upload">
        <input type="file" accept="image/*" onChange={handlePhoto} />
        {p.photo ? (
          <img src={p.photo} className="photo-preview" alt="Profile" />
        ) : (
          <div className="photo-placeholder">📷</div>
        )}
        <div className="upload-text">
          <strong>Click to upload</strong> your photo
        </div>
      </div>

      <div className="section-title">Basic Info</div>
      <Field label="Full Name" name="name" value={p.name} onChange={handleChange} placeholder="e.g. Jane Smith" />
      <Field label="Professional Title" name="role" value={p.role} onChange={handleChange} placeholder="e.g. Senior Software Engineer" />

      <div className="section-title">Contact</div>
      <Field label="Email" name="email" value={p.email} onChange={handleChange} type="email" placeholder="jane@example.com" />
      <div className="field-row">
        <Field label="Phone" name="phone" value={p.phone} onChange={handleChange} placeholder="+1 555 000 0000" />
        <Field label="Location" name="address" value={p.address} onChange={handleChange} placeholder="City, Country" />
      </div>
    </>
  );
}
