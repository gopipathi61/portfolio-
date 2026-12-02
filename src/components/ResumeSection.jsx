import { useEffect, useState } from 'react';
import { FiDownload, FiEye, FiFileText, FiPrinter, FiX } from 'react-icons/fi';
import {
  aboutData,
  educationData,
  experienceData,
  profileData,
  projectsData,
  skillsData,
  strengthsData,
} from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  return (
    <section id="resume" className="section">
      <div className="container">
        <Reveal className="section-header centered">
          <h2 className="section-title">
            My <span className="cyan-text">Resume</span>
          </h2>
          <p className="section-subtitle">
            Download a clean PDF copy of my CV or preview the full structured summary directly in browser.
          </p>
        </Reveal>

        <Reveal direction="zoom" delay={90}>
          <TiltCard as="div" className="card resume-banner" maxTilt={4}>
            <div>
              <h3>{profileData.name} — Python &amp; React Developer CV</h3>
              <p>
                Includes full work history, technical proficiencies in Python, Django, HTML5, CSS3,
                JavaScript, and React.js, academic qualifications, and featured project outcomes.
              </p>
              <div className="resume-highlights">
                <span className="tag">
                  <FiFileText aria-hidden="true" /> PDF Format
                </span>
                <span className="tag">ATS-Friendly Layout</span>
                <span className="tag">Updated 2026</span>
              </div>
            </div>

            <div className="resume-actions">
              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <FiDownload />
                Download CV (PDF)
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setPreviewOpen(true)}
              >
                <FiEye />
                Preview Resume
              </button>
            </div>
          </TiltCard>
        </Reveal>
      </div>

      {previewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={() => setPreviewOpen(false)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 id="resume-modal-title" style={{ fontFamily: 'var(--font-display)' }}>
                  {profileData.name} — Resume Preview
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {profileData.role} · {profileData.email} · {profileData.phone}
                </p>
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}
                  onClick={() => window.print()}
                >
                  <FiPrinter /> Print
                </button>
                <a
                  href={profileData.resumeUrl}
                  download={profileData.resumeFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}
                >
                  <FiDownload /> Download PDF
                </a>
                <button
                  type="button"
                  className="social-icon-btn"
                  aria-label="Close resume preview"
                  onClick={() => setPreviewOpen(false)}
                >
                  <FiX />
                </button>
              </div>
            </div>

            <div className="cv-sheet">
              <div className="cv-sheet-block">
                <h4>Summary</h4>
                <p>{aboutData.paragraphs[0]}</p>
              </div>

              <div className="cv-sheet-block">
                <h4>Core Skills</h4>
                <p>
                  {skillsData.core.map((s) => s.name).join(' · ')} |{' '}
                  {skillsData.additional.join(' · ')}
                </p>
              </div>

              <div className="cv-sheet-block">
                <h4>Experience</h4>
                {experienceData.map((exp) => (
                  <div key={exp.id} style={{ marginBottom: '0.75rem' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>
                      {exp.role} — {exp.company}
                    </strong>{' '}
                    <span style={{ color: 'var(--accent-cyan)', fontSize: '0.82rem' }}>
                      ({exp.period})
                    </span>
                    <ul style={{ marginTop: '0.25rem', paddingLeft: '1rem', listStyle: 'disc' }}>
                      {exp.achievements.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="cv-sheet-block">
                <h4>Projects</h4>
                {projectsData.map((proj) => (
                  <p key={proj.id} style={{ marginBottom: '0.4rem' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>{proj.title}</strong>{' '}
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--accent-cyan)', textDecoration: 'underline' }}
                      >
                        ({proj.live})
                      </a>
                    )}
                    : {proj.description}
                  </p>
                ))}
              </div>

              <div className="cv-sheet-block">
                <h4>Education</h4>
                {educationData.map((edu) => (
                  <p key={edu.id} style={{ marginBottom: '0.35rem' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>{edu.degree}</strong> —{' '}
                    {edu.institution} ({edu.period}) · {edu.grade}
                  </p>
                ))}
              </div>

              <div className="cv-sheet-block">
                <h4>Strengths</h4>
                <ul style={{ paddingLeft: '1rem', listStyle: 'disc' }}>
                  {strengthsData.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
