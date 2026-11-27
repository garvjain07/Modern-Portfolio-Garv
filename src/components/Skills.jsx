import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Cpu, Database, LayoutDashboard, Wrench } from 'lucide-react'
import { SiFastapi, SiJavascript, SiMongodb, SiNodedotjs, SiPython, SiReact, SiScikitlearn, SiSocketdotio } from 'react-icons/si'
import { marqueeSkills, skillGroups } from '../data/skills'
import SectionHeading from './SectionHeading'

const icons = { code: Code2, layout: LayoutDashboard, database: Database, brain: BrainCircuit, wrench: Wrench, cpu: Cpu }
const techIcons = {
  React: SiReact,
  Python: SiPython,
  'Node.js': SiNodedotjs,
  MongoDB: SiMongodb,
  FastAPI: SiFastapi,
  'scikit-learn': SiScikitlearn,
  JavaScript: SiJavascript,
  'Socket.IO': SiSocketdotio,
}

export default function Skills() {
  return (
    <section className="section-shell section-tinted" id="skills">
      <div className="container">
        <SectionHeading eyebrow="What I work with" title="Skills & tools" description="A practical toolkit across product development, data and computer science." centered />
        <div className="skill-marquee" aria-label={`Technologies: ${marqueeSkills.join(', ')}`}>
          <div className="marquee-track">{[...marqueeSkills, ...marqueeSkills].map((skill, index) => {
            const Icon = techIcons[skill]
            return <span className="marquee-chip" key={`${skill}-${index}`}><Icon aria-hidden="true" size={14} />{skill}</span>
          })}</div>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon]
            return (
              <motion.article className="skill-card glass-card" key={group.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 3) * 0.06 }}>
                <div className="skill-heading"><span className="skill-icon"><Icon size={18} /></span><h3>{group.name}</h3></div>
                <div className="skill-chips">{group.items.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
