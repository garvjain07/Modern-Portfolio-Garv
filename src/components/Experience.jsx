import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { experience } from '../data/experience'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section className="section-shell section-tinted" id="experience">
      <div className="container">
        <SectionHeading eyebrow="Where I’ve contributed" title="Experience" description="A few places where I’ve put ideas into practice." />
        <div className="timeline">
          {experience.map((item, index) => (
            <motion.article className="timeline-item" key={item.role} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <span className="timeline-marker" />
              <div className="experience-card glass-card">
                <div className="experience-top">
                  <div><h3>{item.role}</h3><p className="experience-org">{item.organization} <span>·</span> {item.location}</p></div>
                  <span className="date-pill">{item.period}</span>
                </div>
                <ul className="experience-list">{item.description.map((line) => <li key={line}>{line}</li>)}</ul>
                <div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                {index === 0 && <a className="text-link" href="#projects">See Clinexa project <ArrowUpRight size={14} /></a>}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
