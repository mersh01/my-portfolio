import { motion, Variants } from 'framer-motion';

const achievements = [
  {
    icon: '🎓',
    title: 'MSc & Academic Excellence',
    description:
      'Completed an MSc in Computer Engineering and graduated with a 3.71/4.00 CGPA in BSc Electrical and Computer Engineering (2020–2025) from AASTU.',
  },
  {
    icon: '🔬',
    title: 'Security X-Ray AI Research',
    description:
      'Conducted Master’s research on “Enhancing Small Object Detection for Security X-Ray Scanning” using the HiXray dataset (~45,000 images, eight classes).',
  },
  {
    icon: '🏛️',
    title: 'National-Scale Digital Services',
    description:
      'Contributing to MESOB national digital platforms—including Complaint and Feedback Management and MESOB HRMS—at the Ethiopian AI Institute (EAII).',
  },
  {
    icon: '✅',
    title: 'Quality Assurance Leadership',
    description:
      'Supervising QA efforts: organizing test plans, validating workflows and APIs, investigating defects, and partnering with developers to elevate release quality.',
  },
  {
    icon: '🌍',
    title: 'Huawei Seeds for the Future',
    description:
      "Selected as a participant in Huawei's global ICT talent program, gaining exposure to cutting-edge technologies and international collaboration.",
  },
  {
    icon: '💻',
    title: 'Open Source Customization',
    description:
      'Customized the open-source DIGIT Public Grievance Redressal (PGR) microservice for Ethiopian complaint-handling workflows.',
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
