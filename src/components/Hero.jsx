import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si'
import { SOCIAL_LINKS } from '../data/config'

const titles = ['Full-Stack Developer', 'AI/ML Engineer', 'Real-time Apps Builder']
const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
  leetcode: SiLeetcode,
  codeforces: SiCodeforces,
  codechef: SiCodechef,
  email: Mail,
}

function AnimatedNumber({ value, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const reduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduceMotion) {
      setCount(value)
      return undefined
    }

    const start = performance.now()
    let frame
    const update = (now) => {
      const progress = Math.min((now - start) / 900, 1)
      const eased = 1 - (1 - progress) ** 3
      setCount(value * eased)
      if (progress < 1) frame = window.requestAnimationFrame(update)
    }

    frame = window.requestAnimationFrame(update)
    return () => window.cancelAnimationFrame(frame)
  }, [inView, reduceMotion, value])

  return <span ref={ref}>{count.toFixed(decimals)}</span>
}

function ProfileImage() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="profile-frame">
      {!failed ? (
        <img src="/assets/profile.jpg" alt="Garv Jain" width="420" height="500" onError={() => setFailed(true)} />
      ) : (
        <div className="profile-fallback" role="img" aria-label="Profile photo placeholder">
          <span>GJ</span>
          <small>Full-Stack + AI/ML</small>
        </div>
      )}
      <span className="profile-orbit orbit-one" />
      <span className="profile-orbit orbit-two" />
    </div>
  )
}

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) {
      setTypedText(titles[0])
      return undefined
    }

    const currentTitle = titles[titleIndex]
    const complete = typedText === currentTitle
    const empty = typedText.length === 0
    const delay = complete && !deleting ? 1500 : deleting ? 38 : empty ? 300 : 72

    const timer = window.setTimeout(() => {
      if (!deleting && !complete) {
        setTypedText(currentTitle.slice(0, typedText.length + 1))
      } else if (deleting && !empty) {
        setTypedText(currentTitle.slice(0, typedText.length - 1))
      } else if (complete) {
        setDeleting(true)
      } else {
        setDeleting(false)
        setTitleIndex((index) => (index + 1) % titles.length)
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [deleting, reduceMotion, titleIndex, typedText])

  return (
    <section className="hero section-shell" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />
      <div className="container hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="availability"><span className="status-dot" /> Open to internships and jobs <span className="availability-divider">|</span> Full-Stack &amp; AI/ML roles</div>
          <h1>Hi, I&apos;m <span className="gradient-text">Garv Jain</span></h1>
          <p className="hero-role" aria-label={titles[titleIndex]}>
            <span>{typedText}</span><span className="typing-caret" aria-hidden="true">|</span>
          </p>
          <p className="hero-tagline">I build real-time web apps and ML-powered products, from healthcare decision support to face-recognition photo search.</p>
          <p className="hero-subline">B.Tech CSE (Honours in AI) at IIIT Pune <span>·</span> Batch 2023-27</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View Projects <ArrowDownRight size={17} /></a>
            <a className="button button-outline" href="/resume.pdf" download>Download Resume <ArrowDown size={16} /></a>
            <a className="button button-ghost" href="#contact">Contact Me <ArrowUpRight size={16} /></a>
          </div>
          <div className="social-links" aria-label="Social links">
            {SOCIAL_LINKS.map((social) => {
              const Icon = socialIcons[social.icon]
              return (
                <a key={social.label} href={social.href} target={social.href.startsWith('http') && social.href !== '#' ? '_blank' : undefined} rel={social.href.startsWith('http') && social.href !== '#' ? 'noreferrer' : undefined} aria-label={social.label} title={social.label}>
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.12 }}>
          <motion.div className="hero-photo-wrap" animate={reduceMotion ? undefined : { y: [0, -8, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
            <ProfileImage />
          </motion.div>
          <div className="floating-chip chip-rating"><span className="chip-icon">✦</span><span><strong>CodeChef 4★</strong><small>Peak rating <AnimatedNumber value={1852} /></small></span></div>
          <div className="floating-chip chip-hackathon"><span className="chip-icon">◎</span><span><strong>SIH 2024</strong><small>Regional Finalist</small></span></div>
          <div className="floating-chip chip-cgpa"><span className="chip-icon">↗</span><span><strong>CGPA <AnimatedNumber value={8.18} decimals={2} /></strong><small>IIIT Pune</small></span></div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
    </section>
  )
}
