import { FiBriefcase, FiCalendar, FiChevronRight, FiMapPin } from 'react-icons/fi';
import { experienceData } from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-header centered">
          <h2 className="section-title">
            Work <span className="cyan-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Building production Django APIs, React.js interfaces, and full-stack client web applications.
          </p>
        </Reveal>

        <div className="timeline">
          {experienceData.map((exp, index) => (
            <Reveal key={exp.id} direction="left" delay={index * 110}>
              <TiltCard className="card timeline-item" maxTilt={4}>
                <span className="timeline-dot" aria-hidden="true" />

                <div className="timeline-header tilt-depth-1">
                  <div>
                    <h3 className="timeline-role">{exp.role}</h3>
                    <p className="timeline-company">
                      <FiBriefcase
                        style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px' }}
                        aria-hidden="true"
                      />
                      {exp.company} · {exp.type}
                    </p>
                  </div>

                  <div className="timeline-meta">
                    <span className="tag">
                      <FiCalendar aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="tag">
                      <FiMapPin aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="timeline-summary">{exp.summary}</p>

                <ul className="achievement-list">
                  {exp.achievements.map((point) => (
                    <li key={point}>
                      <FiChevronRight aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pill-list">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
