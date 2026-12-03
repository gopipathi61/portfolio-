import { FiDownload } from 'react-icons/fi';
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
      </div>
    </header>
  );
}
