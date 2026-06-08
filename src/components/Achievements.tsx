import { motion, Variants } from 'framer-motion';

const achievements = [
  {
    icon: '🌍',
    title: 'Huawei Seeds for the Future',
    description:
      "Selected as a participant in Huawei's prestigious global ICT talent program, gaining exposure to cutting-edge technologies and international collaboration.",
  },
  {
    icon: '🏛️',
    title: 'National-Scale Software Systems',
    description:
      "Developed and deployed government digital platforms serving thousands of users across Ethiopia, driving the nation's digital transformation initiatives.",
  },
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    description:
      'Built computer vision and machine learning solutions including vehicle counting systems and image classification models using CNNs, KNN, and SVM.',
  },
  {
    icon: '📡',
    title: 'IoT & Embedded Systems',
    description:
      'Designed and implemented IoT-based smart water management systems using ESP32 microcontrollers, sensors, and full-stack web/mobile dashboards.',
  },
  {
    icon: '🎓',
    title: 'Academic Excellence',
    description:
      'Graduated with a 3.71/4.0 CGPA in Electrical and Computer Engineering from Addis Ababa Science and Technology University.',
  },
  {
    icon: '💻',
    title: 'Open Source Contributions',
    description:
      'Customized and extended the DIGIT open-source e-governance platform, contributing to digital government solutions for local requirements.',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

function Achievements() {
  return (
    <section className="achievements" id="achievements">
      <div className="container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        Achievements &amp; Recognition
      </motion.h2>

      <motion.div
        className="achievements-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {achievements.map((item, index) => (
          <motion.div
            className="glass-card achievement-card"
            key={index}
            variants={cardVariants}
          >
            <span className="achievement-icon">{item.icon}</span>
            <h3 className="achievement-title">{item.title}</h3>
            <p className="achievement-description">{item.description}</p>
          </motion.div>
        ))}
      </motion.div>
      </div>
    </section>
  );
}

export default Achievements;
