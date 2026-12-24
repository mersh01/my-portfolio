import React from 'react';
import { motion, Variants } from 'framer-motion';

/* ── Animation variants ── */
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

const lineGrow: Variants = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const dotPop: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      delay: i * 0.25,
      duration: 0.4,
      ease: [0.34, 1.56, 0.64, 1],
    },
  }),
};

const experienceData = [
  {
    company: 'Ethiopian Artificial Intelligence Institute (EAII)',
    role: 'Full-Stack Developer & QA Supervisor',
    period: 'July 2025 — Present',
    location: 'Addis Ababa (On-site)',
    bullets: [
      'Develop and maintain web platforms with React/Next.js, Node.js/Express, Python/Django, and relational and NoSQL databases',
      'Contribute to MESOB national digital platforms (Complaint and Feedback Management): frontend, backend, database design, API integration, and deployment support',
      'Customize the open-source DIGIT Public Grievance Redressal (PGR) microservice for Ethiopian complaint-handling workflows',
      'Lead quality assurance: organize testing, validate features and workflows, investigate defects, and work with developers to improve release quality',
      'Fix bugs, improve performance, and troubleshoot production issues in enterprise applications, including MESOB HRMS',
      'Build, package, and support containerized deployments with Docker',
    ],
    tags: ['React', 'Next.js', 'Node.js', 'Django', 'PostgreSQL', 'MongoDB', 'Docker', 'QA'],
  },
  {
    company: 'Freelance',
    role: 'Independent Application Developer',
    period: 'November 2024 — Present',
    location: 'Remote',
    bullets: [
      'Designed and developed a Flutter delivery and ordering app with separate experiences for customers, administrators, delivery personnel, and restaurant owners',
      'Implemented authentication, data management, API integration, and cloud storage for Android and iOS',
      'Built and contributed to business software, including ERP and smart water management concepts',
    ],
    tags: ['Flutter', 'Dart', 'Node.js', 'REST APIs', 'Cloud Storage', 'ERP'],
  }
];

const educationData = [
  {
    institution: 'Addis Ababa Science and Technology University (AASTU)',
    degree: 'MSc, Computer Engineering',
    period: 'Completed',
    cgpa: '',
  },
  {
    institution: 'Addis Ababa Science and Technology University (AASTU)',
    degree: 'BSc, Electrical and Computer Engineering',
    period: '2020 — 2025',
    cgpa: '3.71/4.00',
  }
];

const Experience: React.FC = () => {
  return (
    <section className="experience" id="experience">
      <motion.h2
        className="section-title"
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={0}
      >
        Professional Experience
      </motion.h2>

      <div className="experience__timeline">
        {/* Vertical connecting line */}
        <motion.div
          className="experience__line"
          variants={lineGrow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        />

        {/* ── Work Experience Entries ── */}
        {experienceData.map((exp, index) => (
          <motion.div
            className="experience__entry"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            key={index}
          >
            {/* Timeline dot */}
            <motion.div className="experience__dot" variants={dotPop} custom={0}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
              </svg>
            </motion.div>

            <motion.div className="experience__card" variants={fadeInUp} custom={1}>
              <div className="experience__card-header">
                <div>
                  <h3 className="experience__role">{exp.role}</h3>
                  <p className="experience__company">{exp.company}</p>
                </div>
                <div className="experience__meta">
                  <span className="experience__period">{exp.period}</span>
                  <span className="experience__location">{exp.location}</span>
                </div>
              </div>

              <ul className="experience__bullets">
                {exp.bullets.map((bullet, i) => (
                  <motion.li key={i} variants={fadeInUp} custom={2 + i}>
                    {bullet}
                  </motion.li>
                ))}
              </ul>

              <motion.div className="experience__tags" variants={fadeInUp} custom={7}>
                {exp.tags.map((tag) => (
                  <span className="experience__tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        ))}

        {/* ── Education Entries ── */}
        {educationData.map((edu, index) => (
          <motion.div
            className="experience__entry"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            key={`edu-${index}`}
          >
            {/* Timeline dot */}
            <motion.div className="experience__dot experience__dot--edu" variants={dotPop} custom={0}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
              </svg>
            </motion.div>

            <motion.div className="experience__card" variants={fadeInUp} custom={1}>
              <div className="experience__card-header">
                <div>
                  <h3 className="experience__role">{edu.degree}</h3>
                  <p className="experience__company">{edu.institution}</p>
                </div>
                <div className="experience__meta">
                  <span className="experience__period">{edu.period}</span>
                  {edu.cgpa && (
                    <span className="experience__cgpa">CGPA: {edu.cgpa}</span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .experience {
          padding: 6rem 2rem;
          max-width: 1000px;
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

        /* ── Timeline ── */
        .experience__timeline {
          position: relative;
          padding-left: 44px;
        }

        .experience__line {
          position: absolute;
          left: 17px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(
            180deg,
            rgba(99, 102, 241, 0.5) 0%,
            rgba(139, 92, 246, 0.3) 60%,
            rgba(139, 92, 246, 0.08) 100%
          );
          transform-origin: top center;
        }

        /* ── Entry ── */
        .experience__entry {
          position: relative;
          margin-bottom: 3rem;
        }

        .experience__entry:last-child {
          margin-bottom: 0;
        }

        /* ── Dot ── */
        .experience__dot {
          position: absolute;
          left: -44px;
          top: 1.6rem;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          z-index: 2;
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15),
                      0 4px 16px rgba(99, 102, 241, 0.25);
        }

        .experience__dot--edu {
          background: linear-gradient(135deg, #8b5cf6, #a78bfa);
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.15),
                      0 4px 16px rgba(139, 92, 246, 0.25);
        }

        /* ── Card ── */
        .experience__card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 2rem;
          transition: border-color 0.3s, background 0.3s;
        }

        .experience__card:hover {
          border-color: rgba(99, 102, 241, 0.25);
          background: rgba(99, 102, 241, 0.04);
        }

        .experience__card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .experience__role {
          font-size: 1.3rem;
          font-weight: 700;
          color: #e4e4e7;
          margin: 0;
        }

        .experience__company {
          font-size: 1rem;
          color: #8b5cf6;
          margin: 0.25rem 0 0;
          font-weight: 500;
        }

        .experience__meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.25rem;
          flex-shrink: 0;
        }

        .experience__period {
          font-size: 0.85rem;
          color: #a1a1aa;
          background: rgba(99, 102, 241, 0.1);
          padding: 0.2rem 0.75rem;
          border-radius: 20px;
          white-space: nowrap;
        }

        .experience__location,
        .experience__cgpa {
          font-size: 0.8rem;
          color: #71717a;
        }

        .experience__cgpa {
          font-weight: 600;
          color: #a78bfa;
        }

        /* ── Bullets ── */
        .experience__bullets {
          list-style: none;
          padding: 0;
          margin: 1.5rem 0;
        }

        .experience__bullets li {
          position: relative;
          padding-left: 1.4rem;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          line-height: 1.7;
          color: #a1a1aa;
        }

        .experience__bullets li::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: #6366f1;
          font-weight: 700;
        }

        .experience__bullets li:last-child {
          margin-bottom: 0;
        }

        /* ── Tags ── */
        .experience__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 1.5rem;
        }

        .experience__tag {
          font-size: 0.78rem;
          font-weight: 500;
          color: #a78bfa;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.2);
          padding: 0.3rem 0.75rem;
          border-radius: 20px;
          transition: background 0.3s, border-color 0.3s;
          white-space: nowrap;
        }

        .experience__tag:hover {
          background: rgba(139, 92, 246, 0.2);
          border-color: rgba(139, 92, 246, 0.4);
        }

        /* ── Responsive ── */
        @media (max-width: 700px) {
          .experience {
            padding: 4rem 1.25rem;
          }

          .experience__timeline {
            padding-left: 36px;
          }

          .experience__dot {
            left: -36px;
            width: 30px;
            height: 30px;
          }

          .experience__dot svg {
            width: 14px;
            height: 14px;
          }

          .experience__line {
            left: 14px;
          }

          .experience__card {
            padding: 1.5rem;
          }

          .experience__card-header {
            flex-direction: column;
            gap: 0.75rem;
          }

          .experience__meta {
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
