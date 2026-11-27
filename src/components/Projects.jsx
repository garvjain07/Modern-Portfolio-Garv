import { featuredProjects } from '../data/projects'
import SectionHeading from './SectionHeading'
import ProjectCard from './ProjectCard'
import OtherProjects from './OtherProjects'

export default function Projects() {
  return (
    <section className="section-shell" id="projects">
      <div className="container">
        <SectionHeading eyebrow="Selected work" title="Projects built to solve real problems." description="A mix of full-stack products, real-time experiences and practical machine learning." />
        <div className="featured-projects">{featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
        <OtherProjects />
      </div>
    </section>
  )
}
