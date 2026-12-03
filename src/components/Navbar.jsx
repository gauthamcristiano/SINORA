import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Work', path: '/work' },
  { name: 'Insights', path: '/insights' },
  { name: 'Careers', path: '/careers' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="nav-logo" onClick={closeMenu}>
          SINORA<span className="logo-dot">®</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? 'nav-link active-link' : 'nav-link'
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="nav-contact mobile-contact"
            onClick={closeMenu}
          >
            Let's Talk <ArrowUpRight size={17} />
          </Link>
        </nav>

        <Link to="/contact" className="nav-contact desktop-contact">
          Let's Talk <ArrowUpRight size={17} />
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  )
}
