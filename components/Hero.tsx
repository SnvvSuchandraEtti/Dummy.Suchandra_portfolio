import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, Mail } from 'lucide-react';
import { personalData } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="section">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>B.Tech CSE · Aditya Engineering College</span>
          </div>
          <h1 className="h1-hero">
            Suchandra Etti
            <span style={{ display: 'block', color: 'var(--accent)', fontSize: '0.62em', marginTop: 10, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
              {personalData.role}
            </span>
          </h1>
          <p className="lead">{personalData.bio}</p>

          <div className="hero-actions">
            <Link to="/projects" className="btn-primary">
              Browse projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href={personalData.socials.github} target="_blank" rel="noreferrer" className="btn-secondary">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <a href={`mailto:${personalData.email}`} className="btn-secondary">
              <Mail size={16} aria-hidden="true" /> Email
            </a>
          </div>

          <p className="proto-note">
            Note: This repo is an alternative prototype. See the current live site at{' '}
            <a href={personalData.livePortfolioUrl} target="_blank" rel="noreferrer">
              suchandra.pages.dev
            </a>.
          </p>
        </div>

        <aside className="monogram-card" aria-label="Profile summary">
          <div className="monogram-head">
            <span>PROFILE / SNAPSHOT</span>
            <span>PROTOTYPE</span>
          </div>
          <div className="monogram-glyph" aria-hidden="true">SE_</div>
          <div className="fact-list">
            <div className="fact-row">
              <span className="fact-label">Focus</span>
              <span className="fact-val">Flutter · React · Node</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Projects listed</span>
              <span className="fact-val">{personalData.projects.length}</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Certificates</span>
              <span className="fact-val">{personalData.certificates.length}</span>
            </div>
            <div className="fact-row">
              <span className="fact-label">Q&amp;A widget</span>
              <span className="fact-val">Local (no API key)</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
