import { useState } from 'react';
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiSend,
  FiUser,
} from 'react-icons/fi';
import { buildGmailComposeUrl, profileData } from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(`From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`);
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: 'Opening your default email client with your message ready to send!',
    });
    setFormState({ name: '', email: '', message: '' });
  };

  const gmailSubject = formState.name.trim()
    ? `Portfolio Inquiry from ${formState.name.trim()}`
    : 'Portfolio Inquiry';
  const gmailBody = [
    formState.name.trim() || formState.email.trim()
      ? `From: ${formState.name.trim() || 'Visitor'}${
          formState.email.trim() ? ` (${formState.email.trim()})` : ''
        }`
      : '',
    formState.message.trim(),
  ]
    .filter(Boolean)
    .join('\n\n');

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <Reveal className="section-header centered">
          <h2 className="section-title">
            Contact <span className="cyan-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Reach out via email, phone, or social platforms for Python, Django, or React.js opportunities.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal direction="left" className="contact-col">
            <TiltCard as="div" className="card contact-info-card" maxTilt={4}>
              <div className="contact-item">
                <div className="contact-item-left">
                  <div className="contact-item-icon" aria-hidden="true">
                    <FiMail />
                  </div>
                  <div>
                    <div className="contact-item-label">Email Address</div>
                    <a
                      href={profileData.socials.email}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-item-value"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '0.45rem 0.75rem', fontSize: '0.8rem' }}
                  onClick={() => handleCopy('email', profileData.email)}
                >
                  {copiedField === 'email' ? <FiCheck /> : <FiCopy />}
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-item">
                <div className="contact-item-left">
                  <div className="contact-item-icon" aria-hidden="true">
                    <FiPhone />
                  </div>
                  <div>
                    <div className="contact-item-label">Phone Number</div>
                    <a
                      href={`tel:${profileData.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-item-value"
                    >
                      {profileData.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '0.45rem 0.75rem', fontSize: '0.8rem' }}
                  onClick={() => handleCopy('phone', profileData.phone)}
                >
                  {copiedField === 'phone' ? <FiCheck /> : <FiCopy />}
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-item">
                <div className="contact-item-left">
                  <div className="contact-item-icon" aria-hidden="true">
                    <FiMapPin />
                  </div>
                  <div>
                    <div className="contact-item-label">Location &amp; Availability</div>
                    <div className="contact-item-value">
                      {profileData.location} · Remote / On-site
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Social Profiles
                </p>
                <div className="social-grid">
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card-link"
                  >
                    <span className="social-card-icon" aria-hidden="true">
                      <FiGithub />
                    </span>
                    <span className="social-card-stack">
                      <span>GitHub</span>
                      <span className="social-card-sub">gopipathi61</span>
                    </span>
                    <FiArrowUpRight className="social-card-arrow" aria-hidden="true" />
                  </a>
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card-link"
                  >
                    <span className="social-card-icon" aria-hidden="true">
                      <FiLinkedin />
                    </span>
                    <span className="social-card-stack">
                      <span>LinkedIn</span>
                      <span className="social-card-sub">venkata-gopi-pathi</span>
                    </span>
                    <FiArrowUpRight className="social-card-arrow" aria-hidden="true" />
                  </a>
                  <a
                    href={buildGmailComposeUrl(profileData.email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-card-link social-card-wide"
                    title={`Email ${profileData.email} via Gmail`}
                  >
                  <span className="social-card-icon" aria-hidden="true">
                    <FiMail />
                  </span>
                  <span className="social-card-stack">
                    <span>Direct Email (Gmail)</span>
                    <span className="social-card-sub">{profileData.email}</span>
                  </span>
                    <FiArrowUpRight className="social-card-arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal direction="right" delay={120} className="contact-col">
            <TiltCard as="div" className="card contact-form-card" maxTilt={4}>
              <div className="contact-form-header">
                <h3>Send a Quick Message</h3>
                <p>Fill out the form below to open a pre-filled message in your email app.</p>
              </div>
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">
                      <FiUser aria-hidden="true" /> Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Alex Morgan"
                      value={formState.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">
                      <FiMail aria-hidden="true" /> Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-field form-field-grow">
                  <label htmlFor="contact-message">
                    <FiMessageSquare aria-hidden="true" /> Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    placeholder="Hi Gopi, I'd love to discuss a Python / React role or project..."
                    value={formState.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {status && (
                  <div className={`form-status ${status.type}`} role="status">
                    {status.text}
                  </div>
                )}

                <div className="contact-form-actions">
                  <button type="submit" className="btn btn-primary">
                    <FiSend />
                    Send via Email App
                  </button>
                  <a
                    href={buildGmailComposeUrl(profileData.email, gmailSubject, gmailBody)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <FiMail />
                    Open in Gmail
                  </a>
                </div>
              </form>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
