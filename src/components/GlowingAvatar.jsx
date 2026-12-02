import { useRef, useState } from 'react';
import { profileData } from '../data/portfolioData';

export default function GlowingAvatar({ size = 'lg' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const stageRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-py * 14).toFixed(2)}deg) rotateY(${(px * 14).toFixed(2)}deg) translateZ(12px)`;
  };

  const handleMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
  };

  return (
    <div
      className="neon-avatar-3d-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={stageRef} className={`neon-avatar-wrap neon-avatar-${size}`}>
        <div className="neon-avatar-aura" aria-hidden="true" />
        <div className="neon-orbit-ring" aria-hidden="true">
          <span className="neon-orbit-dot" />
        </div>
        <div className="neon-orbit-ring-2" aria-hidden="true">
          <span className="neon-orbit-dot" />
        </div>

        <div className="neon-avatar-ring">
          <div className="neon-avatar-inner">
            {!imgFailed ? (
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt={profileData.name}
                className="neon-avatar-img"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="neon-avatar-fallback" aria-label={profileData.name}>
                <svg
                  viewBox="0 0 240 240"
                  className="neon-avatar-svg"
                  role="img"
                  aria-label={`${profileData.name} developer avatar`}
                >
                  <defs>
                    <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00eeff" />
                      <stop offset="100%" stopColor="#b935ff" />
                    </linearGradient>
                    <radialGradient id="avatarBg" cx="50%" cy="40%" r="65%">
                      <stop offset="0%" stopColor="#123856" />
                      <stop offset="100%" stopColor="#061522" />
                    </radialGradient>
                  </defs>
                  <rect width="240" height="240" fill="url(#avatarBg)" />
                  <circle
                    cx="120"
                    cy="92"
                    r="38"
                    fill="none"
                    stroke="url(#avatarGrad)"
                    strokeWidth="3.5"
                  />
                  <circle cx="120" cy="92" r="30" fill="rgba(0, 238, 255, 0.1)" />
                  <path
                    d="M52 214 C56 164, 86 144, 120 144 C154 144, 184 164, 188 214"
                    fill="rgba(0, 238, 255, 0.08)"
                    stroke="url(#avatarGrad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <text
                    x="120"
                    y="102"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="22"
                    fontWeight="700"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {profileData.initials}
                  </text>
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
