import { motion } from 'framer-motion'
import { BrainCircuit, MapPin, Sparkles, Target } from 'lucide-react'
import SectionHeading from './SectionHeading'

const facts = [
  { icon: BrainCircuit, label: 'Focus', value: 'Full-Stack + AI/ML' },
  { icon: Sparkles, label: 'Domains', value: 'Healthcare AI, Computer Vision, Real-time Apps' },
  { icon: MapPin, label: 'Location', value: 'Pune, India' },
  { icon: Target, label: 'Status', value: 'Open to internships and jobs' },
]

export default function About() {
  return (
    <section className="section-shell" id="about">
      <div className="container">
        <SectionHeading eyebrow="A little about me" title="Building useful things with code." />
        <div className="about-layout">
          <motion.p className="about-copy" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            I&apos;m a B.Tech CSE student at IIIT Pune with an Honours in AI. I build full-stack apps with real-time features and apply machine learning to practical problems—from healthcare decision support and event photo search to campus marketplace recommendations. I&apos;m open to internships and jobs in Full-Stack and AI/ML engineering.
          </motion.p>
          <div className="fact-grid">
            {facts.map(({ icon: Icon, label, value }, index) => (
              <motion.article className="fact-card glass-card" key={label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }}>
                <span className="fact-icon"><Icon size={18} /></span>
                <div><span className="fact-label">{label}</span><p>{value}</p></div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
