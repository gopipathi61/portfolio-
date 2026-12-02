import { useState } from 'react';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { profileData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#home" className="brand-logo" aria-label="Go to Home">
          Portfolio<span className="cyan-text">.</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={profileData.resumeUrl}
          download={profileData.resumeFileName}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary nav-cv-btn"
        >
          <FiDownload aria-hidden="true" />
          CV
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <nav
        className={`mobile-drawer ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={handleLinkClick}
          >
            {item.label}
          </a>
        ))}
        <a
          href={profileData.resumeUrl}
          download={profileData.resumeFileName}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          style={{ marginTop: '0.75rem' }}
          onClick={handleLinkClick}
        >
          Download CV
        </a>
      </nav>
    </header>
  );
}
