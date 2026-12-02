import { FiAward, FiBookOpen } from 'react-icons/fi';
import { educationData } from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <Reveal className="section-header centered">
          <h2 className="section-title">
            My <span className="cyan-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Formal computer science education paired with focused full-stack web engineering training.
          </p>
        </Reveal>

        <div className="education-grid">
          {educationData.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 100}>
              <TiltCard className="card education-card">
                <div className="education-top tilt-depth-1">
                  <div className="education-icon" aria-hidden="true">
                    {index === 0 ? <FiAward /> : <FiBookOpen />}
                  </div>
                  <span className="tag">{edu.period}</span>
                </div>

                <h3 className="education-degree">{edu.degree}</h3>
                <p className="education-institution">{edu.institution}</p>
                <p className="education-details">{edu.details}</p>

                <div className="education-footer">
                  <span className="education-grade">{edu.grade}</span>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
