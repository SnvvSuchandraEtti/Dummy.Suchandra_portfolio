import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, Award, X, Briefcase, Mail } from 'lucide-react';
import { Hero } from '../components/Hero';
import { personalData } from '../constants';
import { Certificate } from '../types';

export const Home: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <div>
      <Hero />

      {/* Projects Preview */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2 className="h2-section">Featured Projects</h2>
            </div>
            <Link to="/projects" className="btn-text">
              View all {personalData.projects.length} projects <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {personalData.projects.slice(0, 3).map((project) => (
              <article key={project.id} className="card">
                <div className="project-banner" style={{ background: project.accentColor }} aria-hidden="true" />
                <div className="card-meta">
                  <span>{project.category}</span>
                  <span>{project.date}</span>
                </div>
                <h3 className="card-title">{project.title.split('—')[0].trim()}</h3>
                <p className="card-desc">{project.description}</p>
                <div className="badge-row">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
                <div className="card-footer">
                  <Link to={`/projects/${project.id}`} className="btn-text">
                    Details <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="icon-btn" style={{ width: 32, height: 32 }} aria-label={`GitHub repo for ${project.title}`}>
                      <Github size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Snapshot */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="eyebrow">Timeline</p>
              <h2 className="h2-section">Experience</h2>
            </div>
            <Link to="/experience" className="btn-text">
              Full timeline <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="timeline">
            {personalData.experience.map((exp) => (
              <article key={exp.id} className="card timeline-item">
                <div className="card-meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Briefcase size={13} aria-hidden="true" /> {exp.company}
                  </span>
                  <span>{exp.duration}</span>
                </div>
                <h3 className="card-title">{exp.role}</h3>
                <p className="card-desc">{exp.description}</p>
                <div className="badge-row">
                  {exp.skills.map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" className="section section-alt">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="eyebrow">Credentials</p>
              <h2 className="h2-section">Certificates ({personalData.certificates.length})</h2>
            </div>
          </div>
          <div className="grid-3">
            {personalData.certificates.map((cert) => (
              <article key={cert.id} className="card">
                <div className="card-meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Award size={14} color="#c8f169" aria-hidden="true" /> {cert.issuer}
                  </span>
                  <span>{cert.date}</span>
                </div>
                <h3 className="card-title">{cert.title}</h3>
                <p className="card-desc">{cert.note}</p>
                <div className="card-footer">
                  <button type="button" className="btn-text" onClick={() => setSelectedCert(cert)}>
                    View summary <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section" style={{ borderBottom: 'none' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="eyebrow">Get in touch</p>
          <h2 className="h2-section">Open to collaborations and roles</h2>
          <p className="lead" style={{ margin: '10px auto 24px' }}>
            Reach out via email or visit the live portfolio site for the latest resume and links.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <a href={`mailto:${personalData.email}`} className="btn-primary">
              <Mail size={16} aria-hidden="true" /> {personalData.email}
            </a>
            <a href={personalData.livePortfolioUrl} target="_blank" rel="noreferrer" className="btn-secondary">
              Visit live site <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {selectedCert && (
        <div className="cert-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cert-title" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>{selectedCert.issuer} · {selectedCert.date}</p>
                <h3 id="cert-title" style={{ margin: 0, fontSize: '1.25rem' }}>{selectedCert.title}</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSelectedCert(null)} aria-label="Close certificate summary">
                <X size={16} />
              </button>
            </div>
            <p style={{ color: 'var(--ink-muted)', marginTop: 14, marginBottom: 20 }}>{selectedCert.note}</p>
            <button type="button" className="btn-secondary" onClick={() => setSelectedCert(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};
