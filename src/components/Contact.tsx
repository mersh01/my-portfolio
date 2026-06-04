import React, { useState } from 'react';
import { motion, Variants, AnimatePresence } from 'framer-motion';

const GitHubIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedInIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TwitterIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const MailIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M1.5 4.5A1.5 1.5 0 013 3h18a1.5 1.5 0 011.5 1.5v.671L12 11.73 1.5 5.171V4.5zM1.5 7.079V19.5A1.5 1.5 0 003 21h18a1.5 1.5 0 001.5-1.5V7.079l-10.04 6.28a.75.75 0 01-.92 0L1.5 7.079z" />
  </svg>
);

const MapPinIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

const PhoneIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.25 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
  </svg>
);

const TelegramIcon: React.FC = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.18-.08-.05-.19-.02-.27 0-.11.03-1.84 1.18-5.2 3.45-.49.34-.94.5-1.34.49-.45-.01-1.3-.25-1.94-.46-.78-.26-1.4-.39-1.34-.83.03-.23.36-.47.98-.72 3.82-1.66 6.37-2.76 7.65-3.3 3.63-1.52 4.38-1.78 4.87-1.79.11 0 .35.03.5.15.12.1.16.23.18.33.01.07.02.2.01.32z"/>
  </svg>
);

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact__container">
        {/* Header */}
        <motion.div
          className="contact__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="contact__subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from
            you.
          </p>
        </motion.div>

        <div className="contact__grid">
          {/* Left column — Info cards */}
          <motion.div
            className="contact__info"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div className="contact__card" variants={itemVariants}>
              <span className="contact__card-icon">
                <MailIcon />
              </span>
              <div className="contact__card-body">
                <h3 className="contact__card-title">Email</h3>
                <a
                  href="mailto:meraolfeye6@gmail.com"
                  className="contact__card-value"
                >
                  meraolfeye6@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div className="contact__card" variants={itemVariants}>
              <span className="contact__card-icon">
                <MapPinIcon />
              </span>
              <div className="contact__card-body">
                <h3 className="contact__card-title">Location</h3>
                <p className="contact__card-value">Addis Ababa, Ethiopia</p>
              </div>
            </motion.div>

            <motion.div className="contact__card" variants={itemVariants}>
              <span className="contact__card-icon">
                <CheckIcon />
              </span>
              <div className="contact__card-body">
                <h3 className="contact__card-title">Availability</h3>
                <p className="contact__card-value">
                  Open to freelance &amp; full-time opportunities
                </p>
              </div>
            </motion.div>

            <motion.div className="contact__card" variants={itemVariants}>
              <span className="contact__card-icon">
                <PhoneIcon />
              </span>
              <div className="contact__card-body">
                <h3 className="contact__card-title">Phone</h3>
                <a
                  href="tel:+251983604502"
                  className="contact__card-value"
                >
                  +251 983 604 502
                </a>
              </div>
            </motion.div>

            <motion.div className="contact__socials" variants={itemVariants}>
              <a
                href="https://github.com/mersh01"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/meraol-feye-0b9814214/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://t.me/mersh01"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label="Telegram"
              >
                <TelegramIcon />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-link"
                aria-label="Twitter / X"
              >
                <TwitterIcon />
              </a>
            </motion.div>
          </motion.div>

          {/* Right column — Form */}
          <motion.form
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            noValidate
          >
            <div className="contact__field">
              <label htmlFor="contact-name" className="contact__label">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="contact__input"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                aria-required="true"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email" className="contact__label">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="contact__input"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                aria-required="true"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-subject" className="contact__label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className="contact__input"
                placeholder="What's this about?"
                value={formData.subject}
                onChange={handleChange}
                aria-required="true"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="contact__textarea"
                placeholder="Tell me about your project..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                aria-required="true"
                required
              />
            </div>

            <button type="submit" className="btn-primary contact__submit">
              Send Message
            </button>

            {/* Success toast */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  className="contact__success"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  role="status"
                  aria-live="polite"
                >
                  <CheckIcon />
                  <span>Message sent successfully!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
