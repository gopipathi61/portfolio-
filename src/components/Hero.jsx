import { useEffect, useState } from 'react';
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { buildGmailComposeUrl, profileData } from '../data/portfolioData';
import GlowingAvatar from './GlowingAvatar';

const ROLES = [
  'Python Developer',
  'Django Backend Developer',
  'React.js Developer',
  'Full Stack Developer',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];

    const delay = !deleting && charCount === currentRole.length
      ? 1400
      : deleting && charCount === 0
        ? 350
        : deleting
          ? 45
          : 85;

    const timer = setTimeout(() => {
      if (!deleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === currentRole.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, deleting, roleIndex]);

  const typedRole = ROLES[roleIndex].slice(0, charCount);

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-status-pill hero-stagger-1">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>{profileData.availability} · YGR Global IT Services</span>
          </div>
          <h3 className="hero-greeting hero-stagger-1">Hello, It&apos;s Me</h3>
          <h1 className="hero-title hero-stagger-2">{profileData.name}</h1>
          <h3 className="hero-role hero-stagger-3">
            And I&apos;m a{' '}
            <span className="cyan-text">
              {typedRole}
              <span className="typing-cursor" aria-hidden="true">
                |
              </span>
            </span>
          </h3>
          <p className="hero-description hero-stagger-4">{profileData.tagline}</p>

          <div className="hero-socials hero-stagger-5" aria-label="Social links">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle-btn"
              aria-label="GitHub profile"
            >
              <FiGithub />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle-btn"
              aria-label="LinkedIn profile"
            >
              <FiLinkedin />
            </a>
            <a
              href={`tel:${profileData.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle-btn"
              aria-label={`Call ${profileData.phone}`}
            >
              <FiPhone />
            </a>
            <a
              href={buildGmailComposeUrl(profileData.email)}
              target="_blank"
              rel="noopener noreferrer"
              className="social-circle-btn"
              aria-label="Email via Gmail"
            >
              <FiMail />
            </a>
          </div>

          <div className="hero-actions hero-stagger-6">
            <a href="#about" className="btn btn-primary">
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
        </div>

        <div className="hero-visual hero-stagger-4">
          <GlowingAvatar size="lg" />
        </div>
      </div>
    </section>
  );
}
