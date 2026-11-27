import { ArrowUp, Heart } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { SiLeetcode, SiCodechef, SiCodeforces, SiReact } from 'react-icons/si'
import { SOCIAL_LINKS } from '../data/config'

const footerIcons = { GitHub: FaGithub, LinkedIn: FaLinkedin, LeetCode: SiLeetcode, Codeforces: SiCodeforces, CodeChef: SiCodechef }

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© 2026 Garv Jain <span className="footer-separator">·</span> Built with <Heart size={13} /> and <SiReact className="footer-react-icon" size={14} role="img" aria-label="React" /></p>
        <div className="footer-actions">
          <div className="footer-socials">{SOCIAL_LINKS.filter((social) => social.label !== 'Email').map((social) => {
            const Icon = footerIcons[social.label]
            return <a key={social.label} href={social.href} target={social.href.startsWith('http') && social.href !== '#' ? '_blank' : undefined} rel={social.href.startsWith('http') && social.href !== '#' ? 'noreferrer' : undefined} aria-label={social.label}>{Icon && <Icon size={16} />}</a>
          })}</div>
          <a className="back-top-link" href="#home">Back to top <ArrowUp size={14} /></a>
        </div>
      </div>
    </footer>
  )
}
