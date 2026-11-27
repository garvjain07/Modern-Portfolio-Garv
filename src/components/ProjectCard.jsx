import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const trackPointer = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <motion.article className={`project-card glass-card${project.featured ? ' project-featured' : ''}`} onPointerMove={trackPointer} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}>
      <div className="project-cursor-glow" aria-hidden="true" />
      <div className="project-content">
        <div className="project-title-line"><h3>{project.name}</h3><span className="project-index">0{index + 1}</span></div>
        <p className="project-tagline">{project.tagline}</p>
        <ul className="project-bullets">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        <div className="tag-row">{project.tech.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          <a className="button button-small button-primary" href={project.live} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={15} /></a>
          <a className="button button-small button-outline" href={project.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
        </div>
      </div>
    </motion.article>
  )
}
