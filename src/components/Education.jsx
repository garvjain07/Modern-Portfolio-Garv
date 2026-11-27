import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'

const education = [
  {
    institution: 'Indian Institute of Information Technology, Pune',
    program: 'B.Tech in Computer Science and Engineering',
    period: 'Aug 2023 - May 2027',
    result: 'CGPA 8.18/10',
  },
  {
    institution: 'Indian Institute of Information Technology, Pune',
    program: 'Honours in AI',
    period: 'July 2025 - May 2026',
    result: 'CGPA 8.25/10',
  },
  {
    institution: 'Kendriya Vidyalaya NHDC, Narmada Nagar',
    program: 'Class XII, CBSE',
    period: '2020 - 2022',
    result: '88.4%',
  },
]

export default function Education() {
  return (
    <section className="section-shell section-tinted" id="education">
      <div className="container">
        <SectionHeading eyebrow="Academic background" title="Education" />
        <div className="education-grid">
          {education.map((item, index) => (
            <motion.article className="education-card glass-card" key={`${item.institution}-${item.program}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <span className="education-icon"><GraduationCap size={20} /></span>
              <div className="education-content">
                <div className="education-title"><h3>{item.institution}</h3><span className="date-pill">{item.period}</span></div>
                <p>{item.program}</p>
                <div className="education-result"><strong>{item.result}</strong>{item.detail && <span>{item.detail}</span>}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
