import React from 'react';
import { motion, Variants } from 'framer-motion';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '7+', label: 'Projects Completed' },
  { value: '1000+', label: 'Users Served' },
  { value: '3.71', label: 'CGPA' },
];

const About: React.FC = () => {
  return (
    <section className="about" id="about">
      <motion.h2
        className="section-title"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={0}
      >
        About Me
      </motion.h2>

      <div className="about__content">
        {/* Left — Photo Placeholder */}
        <motion.div
          className="about__photo-wrapper"
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <img 
            src="/profile.jpg" 
            alt="Meraol Feye" 
            className="about__photo-image"
            onError={(e) => {
              // Fallback to github avatar if local profile.jpg is missing
              (e.target as HTMLImageElement).src = 'https://github.com/mersh01.png';
            }}
          />
          <div className="about__photo-decoration" />
        </motion.div>

        {/* Right — Bio + Stats */}
        <div className="about__text-block">
          <motion.p
            className="about__bio"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={1}
          >
            I am a Full-Stack Software Engineer with a passion for building
            scalable, impactful digital solutions. With a solid foundation in
            Electrical and Computer Engineering from Addis Ababa Science and
            Technology University (BSc, 2020-2025; MSc, 2025-Present), I bridge the gap between complex backend
            architectures and intuitive, modern frontend experiences.
          </motion.p>

          <motion.p
            className="about__bio"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={2}
          >
            Currently working at the Ethiopian Artificial Intelligence
            Institute and taking on freelance/remote projects alongside my
            MSc studies, I drive digital transformation initiatives. My work spans
            from designing REST APIs and microservice architectures to crafting
            pixel-perfect user interfaces, delivering systems that serve thousands
            of users.
          </motion.p>

          <motion.p
            className="about__bio"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={3}
          >
            Beyond web development, my expertise extends into Machine Learning,
            Computer Vision, IoT systems, and embedded programming—enabling me
            to bring a holistic, innovative approach to every challenge I tackle.
          </motion.p>

          {/* Quick Stats */}
          <motion.div
            className="about__stats"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                className="about__stat-card"
                key={stat.label}
                variants={fadeInUp}
                custom={4 + i}
              >
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        .about {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 700;
          text-align: center;
          margin-bottom: 3.5rem;
          color: #e4e4e7;
          position: relative;
        }

        .section-title::after {
          content: '';
          display: block;
          width: 60px;
          height: 4px;
          border-radius: 2px;
          background: linear-gradient(90deg, #6366f1, #8b5cf6);
          margin: 0.75rem auto 0;
        }

        .about__content {
          display: flex;
          gap: 4rem;
          align-items: flex-start;
        }

        /* ── Photo ── */
        .about__photo-wrapper {
          position: relative;
          flex-shrink: 0;
        }

        .about__photo-image {
          width: 280px;
          height: 340px;
          object-fit: cover;
          border-radius: 16px;
          position: relative;
          z-index: 1;
          box-shadow: 0 20px 60px rgba(99, 102, 241, 0.25);
          background: rgba(255, 255, 255, 0.05);
        }

        .about__photo-decoration {
          position: absolute;
          inset: 12px -12px -12px 12px;
          border: 2px solid rgba(99, 102, 241, 0.3);
          border-radius: 16px;
          z-index: 0;
        }

        /* ── Text ── */
        .about__text-block {
          flex: 1;
          min-width: 0;
        }

        .about__bio {
          font-size: 1.05rem;
          line-height: 1.85;
          color: #a1a1aa;
          margin-bottom: 1.25rem;
        }

        .about__bio:last-of-type {
          margin-bottom: 2.5rem;
        }

        /* ── Stats ── */
        .about__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .about__stat-card {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 1.25rem 0.75rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          transition: border-color 0.3s, background 0.3s;
        }

        .about__stat-card:hover {
          border-color: rgba(99, 102, 241, 0.35);
          background: rgba(99, 102, 241, 0.06);
        }

        .about__stat-value {
          font-size: 1.75rem;
          font-weight: 700;
          background: linear-gradient(135deg, #6366f1, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .about__stat-label {
          font-size: 0.8rem;
          color: #71717a;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* ── Responsive ── */
        @media (max-width: 900px) {
          .about__content {
            flex-direction: column;
            align-items: center;
            gap: 2.5rem;
          }

          .about__photo-image {
            width: 220px;
            height: 270px;
          }

          .about__stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .about {
            padding: 4rem 1.25rem;
          }

          .about__stats {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
