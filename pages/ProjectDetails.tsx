import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Github, MessageSquare, Calendar } from 'lucide-react';
import { personalData } from '../constants';

export const ProjectDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = personalData.projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="container page-head" style={{ textAlign: 'center', paddingBottom: 96 }}>
        <h1 className="h1-page">Project not found</h1>
        <p className="lead" style={{ margin: '0 auto 24px' }}>
          We could not find a project matching "{id}".
        </p>
        <Link to="/projects" className="btn-primary">Back to Projects</Link>
      </div>
    );
  }

  const askLocalGuide = () => {
    window.dispatchEvent(
      new CustomEvent('open-chat', {
        detail: { query: `Tell me about ${project.title.split('—')[0].trim()}` },
      })
    );
  };

  return (
    <div className="container page-head" style={{ paddingBottom: 72 }}>
      <button type="button" className="btn-secondary" style={{ marginBottom: 24 }} onClick={() => navigate('/projects')}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
      </button>

      <div className="detail-grid">
        <div>
          <div className="badge-row" style={{ marginTop: 0, marginBottom: 14 }}>
            <span className="tag tag-accent">{project.category}</span>
            <span className="tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={12} aria-hidden="true" /> {project.date}
            </span>
          </div>
          <h1 className="h1-page">{project.title}</h1>
          <p className="lead" style={{ color: 'var(--ink)' }}>{project.description}</p>

          <div className="card" style={{ marginTop: 24 }}>
            <h2 className="card-title">Overview</h2>
            <p className="card-desc" style={{ fontSize: '0.96rem', lineHeight: 1.65 }}>
              {project.fullDescription}
            </p>
          </div>

          {project.features && (
            <div className="card" style={{ marginTop: 18 }}>
              <h2 className="card-title">Key features</h2>
              <ul className="check-list">
                {project.features.map((feat) => (
                  <li key={feat} className="check-item">
                    <CheckCircle2 size={17} color="#c8f169" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside style={{ display: 'grid', gap: 18 }}>
          <div className="card">
            <div className="project-banner" style={{ background: project.accentColor }} aria-hidden="true" />
            <h2 className="card-title">Tech stack</h2>
            <div className="badge-row" style={{ marginTop: 6 }}>
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>
            <div style={{ display: 'grid', gap: 10, marginTop: 20 }}>
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-primary" style={{ justifyContent: 'center' }}>
                  <Github size={16} aria-hidden="true" /> View on GitHub
                </a>
              )}
              <button type="button" className="btn-secondary" style={{ justifyContent: 'center' }} onClick={askLocalGuide}>
                <MessageSquare size={16} aria-hidden="true" /> Ask local Q&amp;A guide
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
