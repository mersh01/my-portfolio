import React from 'react';
import { motion, Variants } from 'framer-motion';

interface Project {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  github?: string;
}

const gradientMap: Record<string, string> = {
  'blue-purple': 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  'purple-pink': 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  'cyan-blue': 'linear-gradient(135deg, #06b6d4, #3b82f6)',
  'green-cyan': 'linear-gradient(135deg, #10b981, #06b6d4)',
  'orange-red': 'linear-gradient(135deg, #f97316, #ef4444)',
  'pink-purple': 'linear-gradient(135deg, #ec4899, #8b5cf6)',
  'indigo-blue': 'linear-gradient(135deg, #6366f1, #3b82f6)',
  'amber-orange': 'linear-gradient(135deg, #f59e0b, #f97316)',
};

const projects: Project[] = [
  {
    title: 'Small Object Detection for Security X-Ray Scanning',
    description:
      "Master's research focused on deep-learning detection of small, difficult objects in security X-ray imagery using the HiXray dataset (~45,000 images, eight classes). Evaluated using small-object recall, small-object mAP, and overall detection performance.",
    tags: ['Deep Learning', 'Computer Vision', 'Object Detection', 'HiXray'],
    gradient: 'indigo-blue',
  },
  {
    title: 'AquaSense – Smart Water Management ERP',
    description:
      'A configurable smart-water ERP platform (personal project) exploring customers, meters and devices, billing, payments, inventory, maintenance, and service operations.',
    tags: ['ERP', 'Full-Stack', 'PostgreSQL', 'REST APIs'],
    gradient: 'green-cyan',
  },
  {
    title: 'MESOB Complaint & Feedback Management',
    description:
      'Contributed to MESOB national digital platforms handling citizen complaints and feedback—covering frontend, backend, database design, API integration, and deployment support.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'REST API'],
    gradient: 'blue-purple',
    github: 'https://github.com/mersh01/Citizen-Complaint-Resolution-System',
  },
  {
    title: 'DIGIT Public Grievance Redressal (PGR)',
    description:
      'Customized the open-source DIGIT Public Grievance Redressal (PGR) microservice for Ethiopian complaint-handling workflows, with containerized Docker deployments.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    gradient: 'cyan-blue',
    github: 'https://github.com/mersh01/Digit',
  },
  {
    title: 'Multi-Role Delivery & Ordering App',
    description:
      'A cross-platform Flutter delivery and ordering app for Android and iOS with separate experiences for customers, administrators, delivery personnel, and restaurant owners, including authentication, API integration, and cloud storage.',
    tags: ['Flutter', 'Dart', 'Node.js', 'REST API'],
    gradient: 'orange-red',
  },
  {
    title: 'Unified Government Platform',
    description:
      'A config-driven architecture platform supporting multiple government services through reusable modules. Features dynamic forms, automated workflows, and centralized service management.',
    tags: ['React', 'TypeScript', 'Node.js', 'Config-Driven'],
    gradient: 'purple-pink',
    github: 'https://github.com/mersh01/unified',
  },
  {
    title: 'Meal Share Platform',
    description:
      'A full-stack application designed to connect users for meal sharing and food waste reduction. Includes frontend tracking interfaces, backend REST APIs, and user authentication.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    gradient: 'pink-purple',
    github: 'https://github.com/mersh01/meal-share-tracker-frontend',
  },
  {
    title: 'Chess Tournament System',
    description:
      'A comprehensive web platform to organize, manage, and track chess tournaments. Features player registration, automated matchmaking, real-time score tracking, and dynamic leaderboards.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'],
    gradient: 'amber-orange',
    github: 'https://github.com/mersh01/chess-tournament-system',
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
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

const ArrowIcon: React.FC = () => (
  <svg
    className="projects__card-arrow"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const GitHubIcon: React.FC = () => (
  <svg 
    className="projects__card-github-icon"
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    aria-hidden="true"
  >
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const Projects: React.FC = () => {
  return (
    <section className="projects" id="projects">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        Featured Projects
      </motion.h2>

      <motion.p
        className="projects__subtitle"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        Selected work spanning national-scale platforms, deep-learning research,
        ERP concepts, and cross-platform mobile apps
      </motion.p>

      <motion.div
        className="projects__grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.title}
            className="glass-card projects__card"
            variants={cardVariants}
            whileHover={{
              y: -6,
              transition: { duration: 0.25, ease: 'easeOut' },
            }}
          >
            <div
              className="projects__card-banner"
              style={{ background: gradientMap[project.gradient] }}
            >
              <div className="projects__card-banner-pattern" />
            </div>

            <div className="projects__card-body">
              <div className="projects__card-title-row">
                <h3 className="projects__card-title">{project.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="projects__card-github" 
                      onClick={(e) => e.stopPropagation()}
                      title="View Source on GitHub"
                    >
                      <GitHubIcon />
                    </a>
                  )}
                  <ArrowIcon />
                </div>
              </div>

              <p className="projects__card-description">
                {project.description}
              </p>

              <div className="projects__card-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="projects__card-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <style>{`
        .projects {
          padding: 6rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .projects__subtitle {
          text-align: center;
          color: #94a3b8;
          font-size: 1.1rem;
          line-height: 1.6;
          max-width: 640px;
          margin: 1rem auto 3rem;
        }

        .projects__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.75rem;
        }

        .projects__card {
          border-radius: 1rem;
          overflow: hidden;
          cursor: pointer;
          transition: box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .projects__card:hover {
          box-shadow: 0 8px 40px rgba(99, 102, 241, 0.15);
        }

        .projects__card-banner {
          position: relative;
          height: 8rem;
          overflow: hidden;
        }

        .projects__card-banner-pattern {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(
              circle at 20% 50%,
              rgba(255, 255, 255, 0.08) 1px,
              transparent 1px
            ),
            radial-gradient(
              circle at 80% 20%,
              rgba(255, 255, 255, 0.06) 1px,
              transparent 1px
            );
          background-size: 40px 40px, 60px 60px;
        }

        .projects__card-body {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .projects__card-title-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .projects__card-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: #e2e8f0;
          margin: 0;
          line-height: 1.4;
        }

        .projects__card-arrow {
          flex-shrink: 0;
          color: #64748b;
          margin-top: 2px;
          transition: color 0.25s ease, transform 0.25s ease;
          margin-left: 0.5rem;
        }

        .projects__card:hover .projects__card-arrow {
          color: #818cf8;
          transform: translate(2px, -2px);
        }

        .projects__card-github {
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.2s ease, transform 0.2s ease;
          margin-top: 2px;
        }

        .projects__card-github:hover {
          color: #e2e8f0;
          transform: scale(1.1);
        }

        .projects__card-description {
          font-size: 0.92rem;
          line-height: 1.65;
          color: #94a3b8;
          margin: 0 0 1.25rem;
          flex: 1;
        }

        .projects__card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .projects__card-tag {
          display: inline-block;
          padding: 0.3rem 0.75rem;
          font-size: 0.78rem;
          font-weight: 500;
          color: #c7d2fe;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.18);
          border-radius: 9999px;
          user-select: none;
          transition: background 0.2s ease;
        }

        .projects__card:hover .projects__card-tag {
          background: rgba(99, 102, 241, 0.18);
        }

        @media (max-width: 768px) {
          .projects {
            padding: 4rem 1.25rem;
          }

          .projects__subtitle {
            font-size: 1rem;
            margin-bottom: 2rem;
          }

          .projects__grid {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }

          .projects__card-banner {
            height: 6rem;
          }

          .projects__card-body {
            padding: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
