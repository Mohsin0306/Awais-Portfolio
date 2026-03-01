import { motion } from 'framer-motion';
import { FaHome, FaRocket, FaBullseye, FaEnvelope } from 'react-icons/fa';
import { HiMenu, HiX } from 'react-icons/hi';
import { useState } from 'react';

const navItems = [
  { id: 'home', label: 'Home', icon: FaHome },
  { id: 'services', label: 'Services', icon: FaRocket },
  { id: 'mission', label: 'Mission', icon: FaBullseye },
  { id: 'contact', label: 'Contact', icon: FaEnvelope },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.button
        className="sidebar-toggle"
        onClick={() => setMobileOpen(true)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        aria-label="Open menu"
      >
        <HiMenu size={28} />
      </motion.button>

      <motion.aside
        className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}
        initial={false}
        animate={{ x: mobileOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        <div className="sidebar-inner">
          <motion.button
            className="sidebar-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <HiX size={24} />
          </motion.button>

          <motion.div
            className="sidebar-brand"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="sidebar-logo">ADW</span>
            <span className="sidebar-title">Awais Digital Wallet</span>
          </motion.div>

          <nav className="sidebar-nav">
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                className="sidebar-link"
                onClick={() => scrollTo(item.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.05 }}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.98 }}
              >
                <item.icon className="sidebar-link-icon" />
                <span>{item.label}</span>
              </motion.button>
            ))}
          </nav>

          <motion.div
            className="sidebar-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p>SEO Expert · Blogger · Influencer</p>
          </motion.div>
        </div>
      </motion.aside>

      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
