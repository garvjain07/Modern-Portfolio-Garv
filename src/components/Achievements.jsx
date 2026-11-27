import { motion } from 'framer-motion'
import { Award, Code2, ExternalLink, Trophy, BadgeCheck } from 'lucide-react'
import { achievements } from '../data/achievements'
import SectionHeading from './SectionHeading'

const icons = { sparkles: Award, trophy: Trophy, certificate: BadgeCheck, python: Code2, leetcode: Code2 }

function AchievementCard({ item, index }) {
  const Icon = icons[item.icon]
  return (
    <motion.article className="achievement-card glass-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
      <span className="achievement-icon"><Icon size={21} /></span>
      <span className="achievement-eyebrow">{item.eyebrow}</span>
      <h3>{item.title}</h3>
      {item.detail && <p>{item.detail}</p>}
      {item.link && <a className="text-link" href={item.link} target="_blank" rel="noreferrer">{item.linkLabel || 'View Certificate'} <ExternalLink size={14} /></a>}
    </motion.article>
  )
}

export default function Achievements() {
  const highlights = achievements.filter((item) => item.type !== 'certificate')
  const certificates = achievements.filter((item) => item.type === 'certificate')

  return (
    <section className="section-shell" id="achievements">
      <div className="container">
        <SectionHeading eyebrow="Milestones" title="Achievements & certification" description="A few highlights from competitions and learning." />
        <div className="achievement-grid">
          {highlights.map((item, index) => <AchievementCard key={item.title} item={item} index={index} />)}
        </div>
        <div className="certificate-grid">
          {certificates.map((item, index) => <AchievementCard key={item.title} item={item} index={index + highlights.length} />)}
        </div>
      </div>
    </section>
  )
}
