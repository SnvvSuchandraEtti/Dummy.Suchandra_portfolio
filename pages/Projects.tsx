import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github } from 'lucide-react';
import { personalData } from '../constants';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const categories = ['All', ...Array.from(new Set(personalData.projects.map((p) => p.category)))];

  const q = query.trim().toLowerCase();
  const filtered = personalData.projects.filter((project) => {
    if (filter !== 'All' && project.category !== filter) return false;
    if (!q) return true;
    return (
      project.title.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q) ||
      project.technologies.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="container page-head" style={{ paddingBottom: 72 }}>
      <p className="eyebrow">Directory</p>
      <h1 className="h1-page">Projects</h1>
      <p className="lead">
        Filter by category or search by project title and technology.
      </p>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip${filter === cat ? ' active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
        <input
          type="search"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or stack…"
          aria-label="Search projects"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-box">
          <p style={{ margin: '0 0 12px' }}>No projects match "{query}".</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => { setFilter('All'); setQuery(''); }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid-3">
          {filtered.map((project) => (
            <article key={project.id} className="card">
              <div className="project-banner" style={{ background: project.accentColor }} aria-hidden="true" />
              <div className="card-meta">
                <span>{project.category}</span>
                <span>{project.date}</span>
              </div>
              <h2 className="card-title">{project.title}</h2>
              <p className="card-desc">{project.description}</p>
              <div className="badge-row">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag">{tech}</span>
                ))}
              </div>
              <div className="card-footer">
                <Link to={`/projects/${project.id}`} className="btn-text">
                  View case study <ArrowRight size={14} aria-hidden="true" />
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
      )}
    </div>
  );
};
