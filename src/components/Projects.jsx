import { useState } from 'react';
import { FiCheckCircle, FiExternalLink, FiFolder, FiGithub } from 'react-icons/fi';
import { projectsData } from '../data/portfolioData';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

const CATEGORIES = ['All', 'Full Stack', 'Frontend'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <Reveal className="section-header centered">
          <h2 className="section-title">
            Latest <span className="cyan-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Practical applications built with Python, Django, JavaScript, React.js, HTML5, and CSS3.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="filter-bar" role="tablist" aria-label="Filter projects by stack">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 95}>
              <TiltCard className="card project-card">
                <div className="project-top tilt-depth-1">
                  <div className="project-header-meta">
                    <div className="project-folder" aria-hidden="true">
                      <FiFolder />
                    </div>
                    <span className="tag">{project.category}</span>
                  </div>
                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-btn"
                        aria-label={`${project.title} GitHub repository`}
                        title="View Source on GitHub"
                      >
                        <FiGithub />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-icon-btn"
                        aria-label={`${project.title} live website`}
                        title="Visit Live Website"
                      >
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-desc">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <FiCheckCircle aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tech">
                  {project.tech.map((techName) => (
                    <span key={techName} className="tag">
                      {techName}
                    </span>
                  ))}
                </div>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-link"
                  >
                    Visit Live Website <FiExternalLink aria-hidden="true" />
                  </a>
                )}
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
