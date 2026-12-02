import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { buildGmailComposeUrl, profileData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profileData.name}. All rights reserved.
        </p>

        <div className="footer-socials" aria-label="Footer social links">
          <a
            href={profileData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label="GitHub repositories"
            title="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href={profileData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <FiLinkedin />
          </a>
          <a
            href={`tel:${profileData.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label={`Call ${profileData.phone}`}
            title="Phone"
          >
            <FiPhone />
          </a>
          <a
            href={buildGmailComposeUrl(profileData.email)}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label="Email via Gmail"
            title={profileData.email}
          >
            <FiMail />
          </a>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <a
            href="#home"
            aria-label="Back to top"
            style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'center' }}
          >
            Top <FiArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
