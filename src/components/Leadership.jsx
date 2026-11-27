import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { leadership } from '../data/leadership'

export default function Leadership() {
  return (
    <section className="section-shell section-tinted" id="leadership">
      <div className="container">
        <SectionHeading eyebrow="Team & community" title="Leadership & Community" description="Contributions through campus teams and student communities." />
        <div className="timeline">
          {leadership.map((item, index) => (
            <motion.article className="timeline-item" key={item.role} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
              <span className="timeline-marker" />
              <div className="experience-card glass-card">
                <div className="experience-top">
                  <div><h3>{item.role}</h3><p className="experience-org">{item.organization}{item.location && <> <span>·</span> {item.location}</>}</p></div>
                  {item.period && <span className="date-pill">{item.period}</span>}
                </div>
                <ul className="experience-list">{item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
                {item.tags.length > 0 && <div className="tag-row">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
