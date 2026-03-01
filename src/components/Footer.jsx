import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const socials = [
  { icon: FaFacebookF, label: 'Facebook', href: '#' },
  { icon: FaTwitter, label: 'Twitter', href: '#' },
  { icon: FaInstagram, label: 'Instagram', href: '#' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { icon: FaYoutube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <motion.div
        className="footer-inner"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="footer-social-label">Follow us on Social Media</p>
        <div className="footer-socials">
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              className="footer-social-link"
              aria-label={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <s.icon size={20} />
            </motion.a>
          ))}
        </div>
        <p className="footer-copy">Copyright © Awais Digital Wallet</p>
      </motion.div>
    </footer>
  );
}
