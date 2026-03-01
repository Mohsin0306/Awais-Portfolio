import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const socials = [
  { icon: FaFacebookF, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
];

const stats = [
  { value: '5+', label: 'Experiences' },
  { value: '20+', label: 'Project done' },
  { value: '80+', label: 'Happy Clients' },
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Blurred orange background animations */}
      <div className="hero-bg" aria-hidden="true">
        <motion.div
          className="hero-bg-orb hero-bg-orb-1"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero-bg-orb hero-bg-orb-2"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3],
            x: [0, -25, 0],
            y: [0, 15, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="hero-bg-orb hero-bg-orb-3"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="hero-inner">
        <div className="hero-left">
          <motion.p className="hero-greeting" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            Hi I am
          </motion.p>
          <motion.h1 className="hero-name" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Awais
          </motion.h1>
          <motion.p className="hero-role" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            SEO Expert | Blogger | Influencer
          </motion.p>

          <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            {socials.map((s, i) => (
              <a key={s.label} href={s.href} className="hero-social-link" aria-label={s.label}>
                <s.icon size={20} />
              </a>
            ))}
          </motion.div>

          <motion.div className="hero-buttons" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <motion.a href="#contact" className="btn btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              Hire Me
            </motion.a>
            <motion.a href="#" className="btn btn-outline" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              Download CV
            </motion.a>
          </motion.div>

          <motion.div className="hero-stats" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            {stats.map((stat, i) => (
              <div key={stat.label} className="hero-stat-card">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero-image-wrap"
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.01 }}
        >
          <div className="hero-image-box">
            <div className="hero-image-accent" aria-hidden="true" />
            <img
              src="/awais.png"
              alt="Awais - Content Creator, SEO Specialist, Blogger"
              className="hero-image"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextElementSibling?.classList.add('visible');
              }}
            />
            <div className="hero-image-fade" aria-hidden="true" />
            <div className="hero-image-placeholder">
              <span>AW</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
