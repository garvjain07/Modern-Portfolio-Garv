import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { otherProjects } from '../data/projects'
import { GITHUB_URL } from '../data/config'

export default function OtherProjects() {
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll ? otherProjects : otherProjects.slice(0, 3)

  return (
    <div className="other-projects">
      <div className="other-heading"><div><span className="eyebrow">A few more</span><h3>Other Projects</h3></div><a className="text-link" href={GITHUB_URL} target="_blank" rel="noreferrer">View all on GitHub <ArrowUpRight size={15} /></a></div>
      <div className="other-grid">
        {visibleProjects.map((project, index) => (
          <motion.article className="other-card glass-card" key={project.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 3) * 0.06 }}>
            <div className="other-card-top"><h4>{project.name}</h4><div className="other-links">
              <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ArrowUpRight size={16} /></a>
              <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><Github size={15} /></a>
            </div></div>
            <p>{project.description}</p>
            <div className="tag-row">{project.tech.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          </motion.article>
        ))}
      </div>
      <button className="button button-outline show-more" type="button" onClick={() => setShowAll((value) => !value)}>{showAll ? 'Show less' : 'Show more'} <span aria-hidden="true">{showAll ? '−' : '+'}</span></button>
    </div>
  )
}
