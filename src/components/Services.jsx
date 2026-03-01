import { motion } from 'framer-motion';
import {
  FaVideo,
  FaSearch,
  FaBlog,
  FaWallet,
  FaComments,
  FaHashtag,
} from 'react-icons/fa';

const services = [
  { icon: FaVideo, title: 'Content Creation', desc: 'I create clear, engaging, and value-based digital content, focusing on tutorials and educational videos that help people understand online earning and digital tools easily.' },
  { icon: FaSearch, title: 'SEO', desc: 'I specialize in on-page and off-page SEO, keyword research, and proven ranking strategies to improve website visibility and generate consistent organic traffic growth.' },
  { icon: FaBlog, title: 'Blogging', desc: 'I write SEO-friendly, well-researched, and informative blog posts designed to attract readers, boost rankings, and provide real value to the audience.' },
  { icon: FaWallet, title: 'Digital Skills', desc: 'I work with social media tools, basic graphic design, and digital wallet platforms, helping people understand and use digital systems more effectively.' },
  { icon: FaComments, title: 'Communication', desc: 'I explain complex topics in a simple and easy way, providing step-by-step guidance that helps learners understand quickly and build confidence.' },
  { icon: FaHashtag, title: 'Social Media', desc: 'I strategically manage social media platforms, focusing on content planning and audience engagement to build a strong online presence.' },
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <motion.div
        className="section-inner"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.h2 className="section-title" variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
          Services
        </motion.h2>
        <motion.p className="services-subtitle" variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
          Empowering digital growth through creativity, strategy and smart skills. Content creation, SEO, blogging and practical guidance.
        </motion.p>
        <div className="services-grid">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              className="service-card"
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}
              whileHover={{ y: -4 }}
            >
              <div className="service-icon">
                <s.icon size={28} />
              </div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
