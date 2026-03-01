import { motion } from 'framer-motion';

const aboutText = `I'm Awais — a Content Creator, SEO Specialist, and Blogger helping people grow online through smart digital strategies, valuable content, and practical guidance. I create educational videos, optimize content for search engines, and write blogs that help audiences learn, earn, and build a strong online presence.

Our mission is to empower individuals and businesses with the right digital knowledge, practical skills, and smart strategies to grow online successfully. We aim to simplify content creation, SEO, blogging, and digital earning methods by providing clear, honest, and value-driven guidance. Through education, creativity, and consistency, our goal is to help people build a strong online presence, achieve sustainable growth, and turn digital opportunities into real results.`;

export default function AboutMe() {
  return (
    <section id="about" className="section about">
      <motion.div
        className="about-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
      >
        <motion.h2 className="section-title" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          About Me
        </motion.h2>
        <motion.p className="about-subtitle" variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
          Content Creation, SEO, Blogging & Digital Growth
        </motion.p>

        <div className="about-content">
          <motion.div
            className="about-image-wrap"
            variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }}
          >
            <div className="about-image-circle">
              <img
                src="/awais.png"
                alt="Awais"
                className="about-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling?.classList.add('visible');
                }}
              />
              <div className="about-image-placeholder">
                <span>AW</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="about-text-wrap"
            variants={{ hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 } }}
          >
            <p className="about-text">{aboutText}</p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
