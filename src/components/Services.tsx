import { motion, Variants } from 'framer-motion';

const services = [
  {
    icon: '⚡',
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web platforms built with React, Next.js, Node.js/Express, Python/Django, Java/Spring Boot, PostgreSQL, MongoDB, and Docker.',
  },
  {
    icon: '✅',
    title: 'Quality Assurance & Testing',
    description:
      'Test planning, functional and regression testing, API validation, defect tracking, and release-quality workflows for enterprise applications.',
  },
  {
    icon: '🏗️',
    title: 'System Architecture & APIs',
    description:
      'Designing REST APIs, microservices, system integrations, SQL/NoSQL data models, and fine-grained authentication (RBAC & ABAC).',
  },
  {
    icon: '📱',
    title: 'Mobile App Development',
    description:
      'Cross-platform Android and iOS applications built with Flutter and Dart, featuring multi-role experiences, API integration, and cloud storage.',
  },
  {
    icon: '🤖',
    title: 'AI & Computer Vision',
    description:
      'Machine learning, deep learning, object detection, and data annotation/quality review—backed by Master’s research in small-object detection.',
  },
  {
    icon: '🌐',
    title: 'Digital Transformation & ERP',
    description:
      'Customizing open-source e-government platforms (DIGIT PGR) and designing configurable ERP and business operations software.',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        Services I Offer
      </motion.h2>

      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        Delivering end-to-end software solutions tailored to your needs
      </motion.p>

      <motion.div
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {services.map((service, index) => (
          <motion.div
            className="glass-card service-card"
            key={index}
            variants={cardVariants}
            whileHover={{ scale: 1.05, transition: { duration: 0.25 } }}
          >
            <span className="service-icon">{service.icon}</span>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
      </div>
    </section>
  );
}

export default Services;
