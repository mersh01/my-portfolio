import { motion, Variants } from 'framer-motion';

const testimonials = [
  {
    quote:
      "Meraol's ability to architect and deliver complex systems is remarkable. His work on our digital platform transformed how we serve citizens.",
    name: 'Team Lead',
    title: 'Ethiopian AI Institute',
    accentColor: '#6366f1',
  },
  {
    quote:
      'An exceptional developer who brings both technical expertise and creative problem-solving to every project. His full-stack capabilities are truly impressive.',
    name: 'Project Manager',
    title: 'Government Digital Services',
    accentColor: '#06b6d4',
  },
  {
    quote:
      'Working with Meraol on the IoT project was a great experience. He seamlessly integrated hardware and software into a cohesive, reliable solution.',
    name: 'Senior Engineer',
    title: 'Technology Partner',
    accentColor: '#8b5cf6',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        What People Say
      </motion.h2>

      <motion.p
        className="section-subtitle"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        Feedback from colleagues and collaborators
      </motion.p>

      <motion.div
        className="testimonials-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            className="glass-card testimonial-card"
            key={index}
            variants={cardVariants}
            style={{ borderLeftColor: testimonial.accentColor }}
          >
            <span
              className="testimonial-quote-icon"
              style={{ color: testimonial.accentColor }}
            >
              &ldquo;
            </span>
            <p className="testimonial-text">{testimonial.quote}</p>
            <div className="testimonial-author">
              <span className="testimonial-name">{testimonial.name}</span>
              <span className="testimonial-title">{testimonial.title}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
