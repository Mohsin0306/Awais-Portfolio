import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About me' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact me' },
];

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (sidebarOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setSidebarOpen(false);
  };

  const toggleSidebar = () => setSidebarOpen((open) => !open);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="navbar-logo"
          onClick={() => scrollTo('home')}
        >
          Awais
        </button>

        <nav className="navbar-links">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className="navbar-link"
              onClick={() => scrollTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <motion.a
          href="#contact"
          className="btn btn-nav"
          onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          Hire Me
        </motion.a>

        <button
          type="button"
          className="navbar-toggle"
          onClick={toggleSidebar}
          aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
        >
          {sidebarOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {createPortal(
        <>
          <div
            className={`navbar-backdrop ${sidebarOpen ? 'navbar-backdrop--open' : ''}`}
            onClick={toggleSidebar}
            aria-hidden="true"
          />
          <aside className={`nav-sidebar ${sidebarOpen ? 'nav-sidebar--open' : ''}`}>
            <div className="nav-sidebar-inner">
              <div className="nav-sidebar-header">
                <span className="nav-sidebar-logo">Awais</span>
                <button
                  type="button"
                  className="nav-sidebar-close"
                  onClick={toggleSidebar}
                  aria-label="Close menu"
                >
                  <HiX size={22} />
                </button>
              </div>

              <nav className="nav-sidebar-links">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    className="nav-sidebar-link"
                    onClick={() => scrollTo(link.id)}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="nav-sidebar-footer">
                <p className="nav-sidebar-tagline">
                  SEO Expert · Blogger · Influencer
                </p>
                <motion.button
                  type="button"
                  className="btn nav-sidebar-cta"
                  onClick={() => scrollTo('contact')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Hire Me
                </motion.button>
              </div>
            </div>
          </aside>
        </>,
        document.body
      )}
    </header>
  );
}
