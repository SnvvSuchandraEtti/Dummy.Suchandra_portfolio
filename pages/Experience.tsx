import React from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { personalData } from '../constants';

export const Experience: React.FC = () => {
  return (
    <div className="container page-head" style={{ paddingBottom: 72 }}>
      <p className="eyebrow">Background</p>
      <h1 className="h1-page">Experience &amp; Education</h1>
      <p className="lead">Internships, apprenticeship work, and academic background.</p>

      <h2 className="h2-section" style={{ marginTop: 32, marginBottom: 16 }}>Experience</h2>
      <div className="timeline">
        {personalData.experience.map((exp) => (
          <article key={exp.id} className="card timeline-item">
            <div className="card-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Briefcase size={14} color="#c8f169" aria-hidden="true" /> {exp.company}
              </span>
              <span>{exp.duration}</span>
            </div>
            <h3 className="card-title">{exp.role}</h3>
            <p className="card-desc">{exp.description}</p>
            {exp.mentor && (
              <p style={{ margin: '10px 0 0', fontSize: '0.84rem', color: 'var(--ink-muted)', fontStyle: 'italic' }}>
                Mentors: {exp.mentor}
              </p>
            )}
            <div className="badge-row">
              {exp.skills.map((s) => (
                <span key={s} className="tag">{s}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <h2 className="h2-section" style={{ marginTop: 40, marginBottom: 16 }}>Education</h2>
      <div className="grid-2">
        {personalData.education.map((edu) => (
          <article key={edu.degree} className="card">
            <div className="card-meta">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <GraduationCap size={15} color="#c8f169" aria-hidden="true" /> Education
              </span>
              <span>{edu.year}</span>
            </div>
            <h3 className="card-title">{edu.degree}</h3>
            <p className="card-desc">{edu.institution}</p>
          </article>
        ))}
      </div>
    </div>
  );
};
