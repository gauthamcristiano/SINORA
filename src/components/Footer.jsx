import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  ArrowUp
} from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            SINORA<span>®</span>
          </Link>

          <p>
            Imagine. Innovate. Inspire.
          </p>

          <p className="footer-description">
            We transform ideas into meaningful digital experiences
            through creativity, technology and innovation.
          </p>
        </div>

        <div className="footer-column">
          <h4>EXPLORE</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/work">Our Work</Link>
        </div>

        <div className="footer-column">
          <h4>DISCOVER</h4>
          <Link to="/careers">Careers</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column footer-connect">
          <h4>LET'S CONNECT</h4>

          <a href="mailto:hello@sinora.in">
            <Mail size={17} /> hello@sinora.in
          </a>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <Instagram size={19} />
            </a>

            <a href="#" aria-label="LinkedIn">
              <Linkedin size={19} />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-middle">
        <h2>HAVE AN IDEA?</h2>

        <Link to="/contact" className="footer-cta">
          LET'S MAKE IT REAL
          <ArrowUpRight size={22} />
        </Link>
      </div>

      <div className="footer-bottom">

        <span>
          © {new Date().getFullYear()} SINORA. All rights reserved.
        </span>

        <span>
          IMAGINE. INNOVATE. INSPIRE.
        </span>

        <a href="#top" className="back-to-top">
          BACK TO TOP <ArrowUp size={15} />
        </a>

      </div>

    </footer>
  )
}
