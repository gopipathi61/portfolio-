import { FiCheckCircle, FiDownload } from 'react-icons/fi';
import { aboutData, profileData, strengthsData } from '../data/portfolioData';
import GlowingAvatar from './GlowingAvatar';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container about-split">
        <Reveal direction="left" className="about-visual">
          <GlowingAvatar size="md" />
        </Reveal>

        <Reveal direction="right" delay={120} className="about-content">
          <h2 className="section-title">
            About <span className="cyan-text">Me</span>
          </h2>
          <h3 className="about-subrole">{profileData.role}!</h3>

          <div className="about-paragraphs">
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="strengths-grid" aria-label="Core strengths">
            {strengthsData.map((strength) => (
              <div key={strength} className="strength-pill">
                <FiCheckCircle aria-hidden="true" />
                <span>{strength}</span>
              </div>
            ))}
          </div>

          <div className="about-actions">
            <a href="#skills" className="btn btn-primary">
              More About Me
            </a>
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <FiDownload />
              Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
