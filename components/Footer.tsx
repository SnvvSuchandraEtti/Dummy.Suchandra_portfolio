import React from 'react';
import { Github, Linkedin, Twitter, Mail, MapPin } from 'lucide-react';
import { personalData } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>{personalData.name}</h3>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)', maxWidth: '42ch' }}>
              Alternative React &amp; Vite portfolio prototype. For the current public site, visit{' '}
              <a
                href={personalData.livePortfolioUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent)', textDecoration: 'underline' }}
              >
                suchandra.pages.dev
              </a>.
            </p>
          </div>

          <div>
            <h4 style={{ margin: '0 0 10px', fontSize: '0.92rem' }}>Contact</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={15} color="#c8f169" aria-hidden="true" />
                <a href={`mailto:${personalData.email}`}>{personalData.email}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color="#c8f169" aria-hidden="true" />
                <span>{personalData.location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ margin: '0 0 6px', fontSize: '0.92rem' }}>Connect</h4>
            <div className="icon-row">
              <a href={personalData.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                <Github size={17} />
              </a>
              <a href={personalData.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href={personalData.socials.twitter} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Twitter">
                <Twitter size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {personalData.name} · Prototype archive</span>
          <span>Offline Q&amp;A guide — no API keys exposed in the browser</span>
        </div>
      </div>
    </footer>
  );
};
