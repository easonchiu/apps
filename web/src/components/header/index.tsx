import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './style.css';

const navigationItems = [
  { path: '/', label: 'GAMES' },
  { path: '/privacy', label: 'PRIVACY POLICY' },
  { path: '/terms', label: 'TERMS OF SERVICE' },
  { path: '/contact', label: 'CONTACT' },
  { path: '/feedback', label: 'FEEDBACK' },
] as const;

/** Keeps desktop and mobile navigation in sync, including the two legal pages. */
export default function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  /** Highlights game details under Games and all other pages by their exact route. */
  const isActive = (path: string) => {
    return location.pathname === path ||
      (path === '/' && location.pathname.startsWith('/games/'));
  };

  /** Closes the compact menu after choosing a destination. */
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="app-header">
      <div className="inner">
        <h1 className="logo" />

        <nav className="desktop-nav">
          <ul>
            {navigationItems.map(({ path, label }) => (
              <li key={path}>
                <Link to={path} className={isActive(path) ? 'active' : ''}
                  aria-current={isActive(path) ? 'page' : undefined}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-dropdown${menuOpen ? ' open' : ''}`}>
        <ul>
          {navigationItems.map(({ path, label }) => (
            <li key={path}>
              <Link to={path} className={isActive(path) ? 'active' : ''}
                aria-current={isActive(path) ? 'page' : undefined} onClick={closeMenu}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
