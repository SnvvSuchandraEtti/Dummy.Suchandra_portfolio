import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { personalData } from '../constants';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'Skills', path: '/skills' },
  { name: 'Experience', path: '/experience' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setIsOpen(false)}>
          <span className="brand-mark" aria-hidden="true">SE</span>
          <span>Suchandra Etti</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link${isActive(link.path) ? ' active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={personalData.livePortfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
          >
            Live site <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link${isActive(link.path) ? ' active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={personalData.livePortfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-link"
            onClick={() => setIsOpen(false)}
          >
            Live portfolio (suchandra.pages.dev) ↗
          </a>
        </nav>
      )}
    </header>
  );
};
