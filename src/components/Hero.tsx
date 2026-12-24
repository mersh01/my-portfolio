import { useState, useEffect } from 'react'
import { motion, Variants } from 'framer-motion'

/* ─── Typing Roles ─── */
const roles = [
  'Full-Stack Software Developer',
  'QA Supervisor',
  'AI Engineer',
  'Mobile & Systems Developer',
]

/* ─── Animation Variants ─── */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

/* ─── Floating Shapes ─── */
const floatingShapes = [
  { size: 80, top: '15%', left: '10%', delay: 0, duration: 6, shape: 'circle' },
  { size: 60, top: '25%', right: '15%', delay: 1, duration: 7, shape: 'square' },
  { size: 100, bottom: '20%', left: '5%', delay: 2, duration: 8, shape: 'triangle' },
  { size: 50, top: '60%', right: '10%', delay: 0.5, duration: 5, shape: 'circle' },
  { size: 70, bottom: '30%', right: '25%', delay: 1.5, duration: 6.5, shape: 'hexagon' },
  { size: 40, top: '40%', left: '20%', delay: 3, duration: 7.5, shape: 'square' },
]

/* ─── SVG Icons ─── */
const GitHubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const EmailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
)

const ScrollArrow = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="7 13 12 18 17 13" />
    <polyline points="7 6 12 11 17 6" />
  </svg>
)

/* ─── Geometric Shape Component ─── */
const FloatingShape: React.FC<{
  size: number
  shape: string
  style: React.CSSProperties
  delay: number
  duration: number
}> = ({ size, shape, style, delay, duration }) => {
  const getShapePath = () => {
    switch (shape) {
      case 'circle':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )
      case 'square':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100">
            <rect x="10" y="10" width="80" height="80" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )
      case 'triangle':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100">
            <polygon points="50,10 90,85 10,85" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )
      case 'hexagon':
        return (
          <svg width={size} height={size} viewBox="0 0 100 100">
            <polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <motion.div
      className="hero__floating-shape"
      style={style}
      animate={{
        y: [0, -25, 0, 20, 0],
        rotate: [0, 90, 180, 270, 360],
        scale: [1, 1.05, 1, 0.95, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {getShapePath()}
    </motion.div>
  )
}

/* ─── Typing Hook ─── */
function useTypingEffect(words: string[], typingSpeed = 80, deletingSpeed = 50, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[wordIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentWord.substring(0, displayText.length + 1))

          if (displayText.length + 1 === currentWord.length) {
            setTimeout(() => setIsDeleting(true), pauseDuration)
          }
        } else {
          setDisplayText(currentWord.substring(0, displayText.length - 1))

          if (displayText.length - 1 === 0) {
            setIsDeleting(false)
            setWordIndex((prev) => (prev + 1) % words.length)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration])

  return displayText
}

/* ─── Hero Component ─── */
const Hero: React.FC = () => {
  const typedRole = useTypingEffect(roles)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero" id="home">
      {/* Floating Background Shapes */}
      <div className="hero__shapes" aria-hidden="true">
        {floatingShapes.map((s, i) => {
          const { size, shape, delay, duration, ...pos } = s
          return (
            <FloatingShape
              key={i}
              size={size}
              shape={shape}
              delay={delay}
              duration={duration}
              style={pos as React.CSSProperties}
            />
          )
        })}
      </div>

      {/* Content */}
      <motion.div
        className="hero__content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Greeting */}
        <motion.p className="hero__greeting" variants={itemVariants}>
          Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1 className="hero__name" variants={itemVariants}>
          <span className="gradient-text">Maraol Feye</span>
        </motion.h1>

        {/* Typing Role */}
        <motion.div className="hero__role-wrapper" variants={itemVariants}>
          <span className="hero__role">
            {typedRole}
            <span className="hero__cursor" aria-hidden="true">|</span>
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p className="hero__tagline" variants={itemVariants}>
          Full-stack developer and QA supervisor building national-scale digital
          services at the Ethiopian Artificial Intelligence Institute (EAII).
          MSc in Computer Engineering focused on deep learning and computer vision.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div className="hero__cta" variants={itemVariants}>
          <button
            className="btn-primary"
            onClick={() => scrollTo('projects')}
          >
            View My Work
          </button>
          <button
            className="btn-secondary"
            onClick={() => scrollTo('contact')}
          >
            Get In Touch
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div className="hero__socials" variants={itemVariants}>
          <a
            href="https://github.com/mersh01"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/meraol-feye-0b9814214/"
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href="mailto:meraolfeye6@gmail.com"
            className="hero__social-link"
            aria-label="Email"
          >
            <EmailIcon />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll-Down Indicator */}
      <motion.button
        className="hero__scroll-indicator"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ScrollArrow />
        </motion.div>
        <span className="hero__scroll-text">Scroll Down</span>
      </motion.button>
    </section>
  )
}

export default Hero
