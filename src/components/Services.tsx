import { motion, Variants } from 'framer-motion';

const services = [
  {
    icon: '⚡',
    title: 'Full-Stack Web Development',
    description:
      'End-to-end web application development using modern frameworks like React, Next.js, and Node.js. From concept to deployment, I build scalable, performant solutions.',
  },
  {
    icon: '🏗️',
    title: 'System Architecture & Design',
    description:
      'Designing robust, scalable backend architectures including REST APIs, microservices, and config-driven systems that adapt to evolving business requirements.',
  },
  {
    icon: '📱',
    title: 'Mobile App Development',
    description:
      'Cross-platform mobile applications built with Flutter, featuring intuitive UIs, real-time data synchronization, and seamless backend integration.',
  },
  {
    icon: '🤖',
    title: 'AI & Machine Learning Solutions',
    description:
      'Custom machine learning models, computer vision systems, and intelligent automation solutions to help businesses leverage the power of AI.',
  },
  {
    icon: '🌐',
    title: 'Digital Transformation',
    description:
      'Helping organizations modernize their digital infrastructure through custom platforms, e-government solutions, and workflow automation.',
  },
  {
    icon: '📡',
    title: 'IoT & Embedded Systems',
    description:
      'Smart IoT solutions combining hardware sensors, microcontrollers, and full-stack dashboards for monitoring, automation, and data analysis.',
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
