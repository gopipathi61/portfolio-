import { FaCss3Alt, FaHtml5, FaPython, FaReact } from 'react-icons/fa';
import { SiDjango, SiJavascript } from 'react-icons/si';
import { skillsData } from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

const SKILL_ICON_MAP = {
  python: { Icon: FaPython, color: '#00eeff' },
  django: { Icon: SiDjango, color: '#34d399' },
  html: { Icon: FaHtml5, color: '#fb923c' },
  css: { Icon: FaCss3Alt, color: '#38bdf8' },
  javascript: { Icon: SiJavascript, color: '#fbbf24' },
  react: { Icon: FaReact, color: '#00eeff' },
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-header centered">
          <h2 className="section-title">
            My <span className="cyan-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            Hands-on proficiency across backend Python/Django systems and modern frontend engineering.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skillsData.core.map((skill, index) => {
            const entry = SKILL_ICON_MAP[skill.id] || {
              Icon: FaPython,
              color: '#00eeff',
            };
            const { Icon, color } = entry;

            return (
              <Reveal key={skill.id} delay={index * 75}>
                <TiltCard className="card skill-card">
                  <div className="skill-card-head tilt-depth-1">
                    <div className="skill-identity">
                      <div className="skill-icon-wrap" style={{ color }} aria-hidden="true">
                        <Icon />
                      </div>
                      <div>
                        <h3 className="skill-name">{skill.name}</h3>
                        <span className="skill-category">{skill.category}</span>
                      </div>
                    </div>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>

                  <p className="skill-desc">{skill.summary}</p>

                  <div
                    className="skill-bar-track"
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency`}
                  >
                    <div className="skill-bar-fill" style={{ width: `${skill.level}%` }} />
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160}>
          <div className="card additional-skills-box">
            <span className="additional-skills-label">Tools &amp; Supporting Ecosystem</span>
            <div className="pill-list">
              {skillsData.additional.map((tool) => (
                <span key={tool} className="tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
