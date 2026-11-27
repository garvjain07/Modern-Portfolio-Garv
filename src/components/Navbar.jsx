import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Leadership', 'leadership'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Achievements', 'achievements'],
  ['Contact', 'contact'],
]

export default function Navbar({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Garv Jain, home">
          <span className="brand-mark">GJ</span>
          <span>Garv Jain<span className="brand-period">.</span></span>
        </a>
        <button className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-content${menuOpen ? ' is-open' : ''}`}>
          <div className="nav-links">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a className="button button-small button-outline" href="/resume.pdf" download>
              Resume <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
