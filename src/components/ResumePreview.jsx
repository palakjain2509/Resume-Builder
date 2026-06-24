import { forwardRef } from "react";

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
}

const ResumePreview = forwardRef(({ resumeData }, ref) => {
  const { personal: p, summary, experience, education, skills, certifications = [] } = resumeData;

  return (
    <div className="resume-sheet" ref={ref}>

      {/* ── Header ── */}
      <div className="resume-top">
        <div className="resume-header-inner">
          <div style={{ flex: 1, minWidth: 0, marginRight: 20 }}>
            <div className="resume-name">{p.name || "Your Name"}</div>
            <div className="resume-role">{p.role || "Professional Title"}</div>
            <div className="resume-contact-row">
              {[p.email, p.phone, p.address].filter(Boolean).map((val, i) => (
                <span className="resume-contact-item" key={i}>
                  <span className="resume-contact-icon">
                    {i === 0 ? "✉" : i === 1 ? "☎" : "📍"}
                  </span>
                  {val}
                </span>
              ))}
            </div>
          </div>
          {p.photo ? (
            <img src={p.photo} className="resume-photo" alt="Profile" />
          ) : (
            <div className="resume-photo-placeholder">
              {p.name ? initials(p.name) : "?"}
            </div>
          )}
        </div>
      </div>

      {/* ── Career Summary (full-width band) ── */}
      {summary?.text && (
        <div style={{
          padding: "16px 36px",
          background: "#f0eeff",
          borderBottom: "1px solid #ddd9f9",
        }}>
          <div style={{
            fontSize: "8.5px", fontWeight: 800, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "#6c63ff", marginBottom: 6,
          }}>
            Career Summary
          </div>
          <p style={{ fontSize: "11px", color: "#333", lineHeight: 1.7, margin: 0 }}>
            {summary.text}
          </p>
        </div>
      )}

      {/* ── Body ── */}
      <div className="resume-body">

        {/* Main column */}
        <div className="resume-main">

          {/* Experience */}
          <div className="resume-section">
            <div className="resume-section-label">Experience</div>
            {experience.length === 0 ? (
              <span className="empty-hint">Add your work experience →</span>
            ) : (
              experience.map((exp, i) => (
                <div className="resume-entry" key={i}>
                  <div className="entry-head">
                    <span className="entry-name">{exp.title || "Role"}</span>
                    {(exp.start || exp.end) && (
                      <span className="entry-date">
                        {exp.start}{exp.start && exp.end ? " – " : ""}{exp.end}
                      </span>
                    )}
                  </div>
                  {exp.company && <div className="entry-sub">{exp.company}</div>}
                  {exp.desc && (
                    <div className="entry-desc">
                      {exp.desc.split("\n").map((line, j) => <span key={j}>{line}<br /></span>)}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Education */}
          <div className="resume-section">
            <div className="resume-section-label">Education</div>
            {education.length === 0 ? (
              <span className="empty-hint">Add your education →</span>
            ) : (
              education.map((edu, i) => (
                <div className="resume-entry" key={i}>
                  <div className="entry-head">
                    <span className="entry-name">{edu.school || "Institution"}</span>
                    {(edu.start || edu.end) && (
                      <span className="entry-date">
                        {edu.start}{edu.start && edu.end ? " – " : ""}{edu.end}
                      </span>
                    )}
                  </div>
                  {edu.degree && <div className="entry-sub">{edu.degree}</div>}
                  {edu.notes && <div className="entry-desc">{edu.notes}</div>}
                </div>
              ))
            )}
          </div>

          {/* Certifications */}
          {certifications.length > 0 && (
            <div className="resume-section">
              <div className="resume-section-label">Certifications</div>
              {certifications.map((cert, i) => (
                <div className="resume-entry" key={i}>
                  <div className="entry-head">
                    <span className="entry-name">{cert.name || "Certification"}</span>
                    {cert.date && (
                      <span className="entry-date">
                        {cert.date}{cert.expiry ? ` – ${cert.expiry}` : ""}
                      </span>
                    )}
                  </div>
                  {cert.issuer && <div className="entry-sub">{cert.issuer}</div>}
                  {cert.credentialId && (
                    <div className="entry-desc">
                      ID: {cert.credentialId}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Aside */}
        <div className="resume-aside">

          {/* Contact */}
          {(p.email || p.phone || p.address) && (
            <div className="aside-section">
              <span className="aside-label">Contact</span>
              {[p.email, p.phone, p.address].filter(Boolean).map((val, i) => (
                <div className="contact-line" key={i}>
                  <span className="contact-dot" />
                  {val}
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div className="aside-section">
              <span className="aside-label">Skills</span>
              {skills.filter((s) => s.name.trim()).map((skill, i) => (
                <div className="skill-item" key={i}>
                  <div className="skill-item-name">{skill.name}</div>
                  <div className="skill-bar-track">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${(skill.level / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Certifications badges in aside (if any) */}
          {certifications.length > 0 && (
            <div className="aside-section">
              <span className="aside-label">Certified In</span>
              {certifications.filter(c => c.name).map((cert, i) => (
                <div key={i} style={{
                  fontSize: "9.5px", fontWeight: 600,
                  color: "#5a4fcf", background: "#ede9ff",
                  border: "1px solid #c4b8ff",
                  borderRadius: 4, padding: "3px 7px",
                  marginBottom: 5, display: "inline-block",
                  marginRight: 4,
                }}>
                  🏅 {cert.name}
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
});

ResumePreview.displayName = "ResumePreview";
export default ResumePreview;
