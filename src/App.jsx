import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import PersonalInfo from "./components/PersonalInfo";
import Summary from "./components/Summary";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import ResumePreview from "./components/ResumePreview";
import "./App.css";

const TABS = [
  { id: "Personal",       icon: "👤" },
  { id: "Summary",        icon: "📝" },
  { id: "Experience",     icon: "💼" },
  { id: "Education",      icon: "🎓" },
  { id: "Skills",         icon: "⚡" },
  { id: "Certifications", icon: "🏅" },
];

function calcProgress(data) {
  const fields = [
    data.personal.name,
    data.personal.email,
    data.personal.phone,
    data.personal.role,
    data.summary?.text,
    data.experience.length > 0,
    data.education.length > 0,
    data.skills.length > 0,
    data.certifications?.length > 0,
  ];
  const filled = fields.filter(Boolean).length;
  return Math.round((filled / fields.length) * 100);
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Personal");
  const [downloading, setDownloading] = useState(false);
  const [resumeData, setResumeData] = useState({
    personal:       { name: "", role: "", email: "", phone: "", address: "", photo: "" },
    summary:        { text: "", tone: "professional" },
    experience:     [],
    education:      [],
    skills:         [],
    certifications: [],
  });

  const resumeRef = useRef(null);
  const progress = calcProgress(resumeData);

  const downloadPDF = async () => {
    setDownloading(true);
    try {
      const input = resumeRef.current;
      const canvas = await html2canvas(input, { scale: 2.5, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = 210;
      const pageHeight = 297;
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save(`${resumeData.personal.name || "Resume"}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="app">

      {/* ── Top bar ── */}
      <div className="topbar">
        <div className="topbar-left">
          <div className="sidebar-logo-icon">R/</div>
          <span className="topbar-title">Resume Builder</span>
        </div>
        <div className="topbar-right">
          <div className="topbar-author">
            <span className="topbar-name">Palak Jain</span>
            <span className="topbar-email">jain.palak2509@gmail.com</span>
          </div>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="dh-btn"
          >
            🦸 Built for Digital Heroes
          </a>
        </div>
      </div>

      <div className="app-body">
        {/* ── Sidebar ── */}
        <div className="sidebar">
          <div className="sidebar-tabs">
            {TABS.map(({ id, icon }) => (
              <button
                key={id}
                className={`sidebar-tab ${activeTab === id ? "active" : ""}`}
                onClick={() => setActiveTab(id)}
                title={id}
              >
                <span className="tab-icon">{icon}</span>
                <span className="tab-label">{id}</span>
              </button>
            ))}
          </div>

          <div className="progress-bar-wrap">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="progress-label">{progress}% complete</span>
          </div>

          <div className="sidebar-body">
            {activeTab === "Personal"       && <PersonalInfo   resumeData={resumeData} setResumeData={setResumeData} />}
            {activeTab === "Summary"        && <Summary        resumeData={resumeData} setResumeData={setResumeData} />}
            {activeTab === "Experience"     && <Experience     resumeData={resumeData} setResumeData={setResumeData} />}
            {activeTab === "Education"      && <Education      resumeData={resumeData} setResumeData={setResumeData} />}
            {activeTab === "Skills"         && <Skills         resumeData={resumeData} setResumeData={setResumeData} />}
            {activeTab === "Certifications" && <Certifications resumeData={resumeData} setResumeData={setResumeData} />}
          </div>

          <div className="sidebar-footer">
            <button className="download-btn" onClick={downloadPDF} disabled={downloading}>
              {downloading ? "⏳ Generating..." : "⬇ Download PDF"}
            </button>
          </div>
        </div>

        {/* ── Preview ── */}
        <div className="preview-area">
          <span className="preview-label">Live Preview</span>
          <ResumePreview ref={resumeRef} resumeData={resumeData} />
        </div>
      </div>

    </div>
  );
}
