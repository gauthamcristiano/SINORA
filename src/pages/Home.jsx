import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Layers3,
  Code2,
  Palette,
  Play
} from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'Digital Experiences',
    description: 'We design and develop immersive digital experiences that make brands impossible to ignore.',
    icon: <Code2 />
  },
  {
    number: '02',
    title: 'Creative & Branding',
    description: 'We build distinctive identities that communicate personality, purpose and vision.',
    icon: <Palette />
  },
  {
    number: '03',
    title: 'Visual Storytelling',
    description: 'We transform ideas into powerful visual stories through design, motion and media.',
    icon: <Play />
  },
  {
    number: '04',
    title: 'Technology Solutions',
    description: 'We create thoughtful digital solutions that simplify processes and unlock possibilities.',
    icon: <Layers3 />
  }
]

const projects = [
  {
    number: '01',
    category: 'WEB DEVELOPMENT',
    title: 'Digital Experiences',
    description: 'Purposeful websites designed to move businesses forward.',
    color: 'project-indigo'
  },
  {
    number: '02',
    category: 'BRAND IDENTITY',
    title: 'Visual Identities',
    description: 'Distinctive visual languages built around bold ideas.',
    color: 'project-orange'
  },
  {
    number: '03',
    category: 'CREATIVE MEDIA',
    title: 'Beyond The Frame',
    description: 'Creative storytelling through motion and imagination.',
    color: 'project-lime'
  }
]

export default function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-grid"></div>

        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="status-dot"></span>
            INDEPENDENT CREATIVE TECHNOLOGY STUDIO
          </div>

          <h1>
            Ideas become
            <br />
            <span className="hero-highlight">extraordinary.</span>
          </h1>

          <p className="hero-description">
            We combine creativity, design and technology
            to build meaningful digital experiences
            for a world that never stands still.
          </p>

          <div className="hero-actions">

            <Link to="/contact" className="button-primary">
              Start a project <ArrowUpRight size={19} />
            </Link>

            <Link to="/work" className="button-secondary">
              Explore our work <ArrowUpRight size={19} />
            </Link>

          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={17} />
          </div>

        </div>

        <div className="hero-visual">

          <div className="orb orb-one"></div>
          <div className="orb orb-two"></div>
          <div className="orb orb-three"></div>

          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          <div className="floating-card card-one">
            <Sparkles size={18} />
            <span>CREATIVITY</span>
          </div>

          <div className="floating-card card-two">
            <span className="card-number">01</span>
            <span>IMAGINATION IN MOTION</span>
          </div>

          <div className="hero-stamp">
            <span>THINK</span>
            <span>BEYOND</span>
            <span>LIMITS.</span>
          </div>

        </div>

        <div className="hero-index">
          <span>01 / 07</span>
          <span>THE BEGINNING</span>
        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="intro section-padding">

        <div className="section-label">
          <span>01</span>
          <span>WHO WE ARE</span>
        </div>

        <div className="intro-content">

          <h2>
            Not here to follow
            <span className="text-indigo"> the ordinary.</span>
          </h2>

          <div className="intro-bottom">

            <p>
              SINORA is a creative technology studio driven by
              imagination and innovation. We bring ideas,
              people and technology together to create
              experiences that matter.
            </p>

            <Link to="/about" className="text-link">
              Discover SINORA <ArrowUpRight size={19} />
            </Link>

          </div>

        </div>

      </section>

      {/* SERVICES */}

      <section className="services-section section-padding">

        <div className="section-heading">

          <div className="section-label">
            <span>02</span>
            <span>WHAT WE DO</span>
          </div>

          <h2>
            Creativity meets
            <br />
            <span className="text-orange">possibility.</span>
          </h2>

          <p>
            From the first spark of an idea to its final execution,
            we turn possibilities into meaningful outcomes.
          </p>

        </div>

        <div className="services-grid">

          {services.map((service) => (
            <article className="service-card" key={service.number}>

              <div className="service-card-top">
                <span>{service.number}</span>
                <div className="service-icon">{service.icon}</div>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link to="/services" className="service-arrow">
                <ArrowUpRight size={21} />
              </Link>

            </article>
          ))}

        </div>

        <Link to="/services" className="all-services">
          EXPLORE ALL SERVICES <ArrowUpRight size={17} />
        </Link>

      </section>

      {/* BRAND STATEMENT */}

      <section className="statement-section">

        <div className="statement-inner">

          <span className="statement-label">
            OUR PHILOSOPHY
          </span>

          <h2>
            IMAGINE<span>.</span>
            <br />
            INNOVATE<span className="orange-dot">.</span>
            <br />
            INSPIRE<span className="lime-dot">.</span>
          </h2>

          <div className="statement-side">
            <span>THINK DIFFERENTLY.</span>
            <span>CREATE FEARLESSLY.</span>
            <span>MOVE FORWARD.</span>
          </div>

        </div>

        <div className="statement-decoration"></div>

      </section>

      {/* WORK */}

      <section className="work-section section-padding">

        <div className="work-heading">

          <div>
            <div className="section-label">
              <span>03</span>
              <span>SELECTED WORK</span>
            </div>

            <h2>
              Made to make
              <br />
              <span className="text-indigo">an impact.</span>
            </h2>
          </div>

          <Link to="/work" className="text-link">
            Explore all work <ArrowUpRight size={19} />
          </Link>

        </div>

        <div className="projects-grid">

          {projects.map((project) => (
            <article
              className={`project-card ${project.color}`}
              key={project.number}
            >

              <div className="project-art">
                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-shape"></div>

                <ArrowUpRight className="project-icon" size={28} />
              </div>

              <div className="project-info">

                <span>{project.category}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

              </div>

            </article>
          ))}

        </div>

        <p className="portfolio-note">
          Selected creative directions and conceptual showcases.
        </p>

      </section>

      {/* WHY SINORA */}

      <section className="why-section section-padding">

        <div className="section-label">
          <span>04</span>
          <span>WHY SINORA</span>
        </div>

        <div className="why-content">

          <h2>
            Different thinking.
            <br />
            <span className="text-indigo">Meaningful creation.</span>
          </h2>

          <div className="why-grid">

            <div>
              <span>01</span>
              <h3>Curiosity First</h3>
              <p>
                We question the obvious and explore ideas
                beyond conventional boundaries.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Design With Purpose</h3>
              <p>
                Every detail has a reason. Every experience
                should create value.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Technology With Vision</h3>
              <p>
                We embrace emerging possibilities to
                create better digital experiences.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* PROCESS */}

      <section className="process-section section-padding">

        <div className="section-label">
          <span>05</span>
          <span>HOW WE THINK</span>
        </div>

        <h2>
          From possibility
          <br />
          to <span className="text-orange">reality.</span>
        </h2>

        <div className="process-grid">

          {[
            ['01', 'Discover', 'Understand the idea, the challenge and the opportunity.'],
            ['02', 'Imagine', 'Explore creative directions and possibilities.'],
            ['03', 'Create', 'Transform the vision into a thoughtful experience.'],
            ['04', 'Evolve', 'Refine, improve and move forward.']
          ].map(([number, title, description]) => (

            <div className="process-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>

          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="cta-section">

        <div className="cta-content">

          <span>HAVE SOMETHING IN MIND?</span>

          <h2>
            Let's create
            <br />
            <span>what's next.</span>
          </h2>

          <p>
            Every extraordinary idea starts somewhere.
            Let's start yours.
          </p>

          <Link to="/contact" className="button-dark">
            Let's talk <ArrowUpRight size={20} />
          </Link>

        </div>

        <div className="cta-decoration"></div>

      </section>

    </div>
  )
}
