import { motion } from 'framer-motion';

const items = [
  { title: 'SEO & Content', tag: 'Digital Strategy' },
  { title: 'Blogging', tag: 'Content' },
  { title: 'Social Media', tag: 'Growth' },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section portfolio">
      <motion.div
        className="section-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
      >
        <h2 className="section-title">Portfolio</h2>
        <p className="portfolio-subtitle">A selection of work in content, SEO and digital growth.</p>
        <div className="portfolio-grid">
          {items.map((item, i) => (
            <motion.article
              key={item.title}
              className="portfolio-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="portfolio-card-inner">
                <span className="portfolio-tag">{item.tag}</span>
                <h3 className="portfolio-title">{item.title}</h3>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
