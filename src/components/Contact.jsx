import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Mail, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { EMAIL, LOCATION, SOCIAL_LINKS } from '../data/config'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si'

const contactSocials = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  LeetCode: SiLeetcode,
  Codeforces: SiCodeforces,
  CodeChef: SiCodechef,
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const subject = `Portfolio contact from ${data.get('name')}`
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
    // Replace this mailto handoff with a Formspree or EmailJS endpoint when a backend is available.
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
    form.reset()
  }

  return (
    <section className="section-shell contact-section" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Have a project in mind?" title="Let’s build something together" description="I'm open to internships and jobs in full-stack and AI/ML roles. Reach out, I reply quickly." />
        <div className="contact-layout">
          <motion.div className="contact-details" initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <a className="contact-info-card glass-card" href={`mailto:${EMAIL}`}><span className="contact-icon"><Mail size={18} /></span><span><small>Email</small><strong>{EMAIL}</strong></span><ArrowUpRight size={16} /></a>
            <div className="contact-info-card glass-card"><span className="contact-icon"><MapPin size={18} /></span><span><small>Location</small><strong>{LOCATION}</strong></span></div>
            <div className="contact-social-grid" aria-label="Social profiles">
              {SOCIAL_LINKS.filter((social) => social.label !== 'Email').map((social) => {
                const Icon = contactSocials[social.label]
                return (
                  <a className="contact-info-card contact-social-card glass-card" key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.label} profile`}>
                    <span className="contact-icon">{Icon && <Icon size={17} />}</span>
                    <span><small>Social profile</small><strong>{social.label}</strong></span>
                    <ArrowUpRight size={15} />
                  </a>
                )
              })}
            </div>
          </motion.div>
          <motion.form className="contact-form glass-card" onSubmit={handleSubmit} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="form-row">
              <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required minLength="2" maxLength="80" /></label>
              <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength="120" /></label>
            </div>
            <label>Message<textarea name="message" rows="5" placeholder="Tell me a little about what you have in mind..." required minLength="10" maxLength="2000" /></label>
            <div className="form-footer"><p>Your email app will open to send your message.</p><button className="button button-primary" type="submit">{submitted ? 'Email ready' : 'Send message'} {submitted ? <Check size={16} /> : <ArrowUpRight size={16} />}</button></div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
