import { motion } from 'framer-motion';
import { FaBullseye } from 'react-icons/fa';

const text = `Our mission is to empower individuals and businesses with the right digital knowledge, practical skills, and smart strategies to grow online successfully. We aim to simplify content creation, SEO, blogging, and digital earning methods by providing clear, honest, and value-driven guidance. Through education, creativity, and consistency, our goal is to help people build a strong online presence, achieve sustainable growth, and turn digital opportunities into real results.`;

export default function Mission() {
  return (
    <section id="mission" className="section mission">
      <motion.div
        className="mission-inner"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="mission-icon-wrap"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', damping: 12 }}
        >
          <FaBullseye className="mission-icon" />
        </motion.div>
        <h2 className="section-title mission-title">Our Mission</h2>
        <motion.p
          className="mission-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {text}
        </motion.p>
      </motion.div>
    </section>
  );
}
