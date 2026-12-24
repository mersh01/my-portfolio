import React from 'react';
import { motion, Variants } from 'framer-motion';

interface SkillCategory {
  icon: string;
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    icon: '🎨',
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    icon: '⚙️',
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Python', 'Django', 'Java', 'Spring Boot', 'PHP/Laravel'],
  },
  {
    icon: '📱',
    title: 'Mobile',
    skills: ['Flutter', 'Dart'],
  },
  {
    icon: '🗄️',
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'SQL/NoSQL Data Modelling'],
  },
  {
    icon: '🏗️',
    title: 'Architecture',
    skills: ['REST APIs', 'Microservices', 'System Integration', 'Authentication', 'RBAC', 'ABAC'],
  },
  {
    icon: '🚀',
    title: 'DevOps',
    skills: ['Docker', 'Git', 'GitHub', 'Containerized Deployment', 'Production Troubleshooting'],
  },
  {
    icon: '🧠',
    title: 'AI & Computer Vision',
    skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Object Detection', 'Data Annotation & Quality Review'],
  },
  {
    icon: '✅',
    title: 'Quality Assurance (QA)',
    skills: ['Test Planning', 'Functional & Regression Testing', 'Defect Tracking', 'API Validation'],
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

const pillContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.2,
    },
  },
};

const pillVariants: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

const Skills: React.FC = () => {
  return (
    <section className="skills" id="skills">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        Technical Skills
      </motion.h2>

      <motion.div
        className="skills__grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.title}
            className="glass-card skills__card"
            variants={cardVariants}
          >
            <div className="skills__card-header">
              <span className="skills__card-icon">{category.icon}</span>
              <h3 className="skills__card-title">{category.title}</h3>
            </div>

            <motion.div
              className="skills__pills"
              variants={pillContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {category.skills.map((skill) => (
                <motion.span
                  key={skill}
                  className="skills__pill"
                  variants={pillVariants}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: '0 0 20px rgba(99, 102, 241, 0.45)',
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      <style>{`
        .skills {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .skills__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.75rem;
          margin-top: 3rem;
        }

        .skills__card {
          padding: 2rem;
          border-radius: 1rem;
          transition: transform 0.3s ease;
        }

        .skills__card:hover {
          transform: translateY(-4px);
        }

        .skills__card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .skills__card-icon {
          font-size: 1.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.75rem;
          height: 2.75rem;
          border-radius: 0.75rem;
          background: rgba(99, 102, 241, 0.12);
        }

        .skills__card-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0;
        }

        .skills__pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
        }

        .skills__pill {
          display: inline-block;
          padding: 0.4rem 1rem;
          font-size: 0.85rem;
          font-weight: 500;
          color: #c7d2fe;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: 9999px;
          cursor: default;
          transition: background 0.25s ease, border-color 0.25s ease;
          user-select: none;
        }

        .skills__pill:hover {
          background: rgba(99, 102, 241, 0.22);
          border-color: rgba(99, 102, 241, 0.45);
          color: #fff;
        }

        @media (max-width: 768px) {
          .skills {
            padding: 4rem 1.25rem;
          }

          .skills__grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }

          .skills__card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
