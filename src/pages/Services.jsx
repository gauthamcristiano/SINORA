import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Code2,
  Palette,
  Clapperboard,
  Cpu,
  Layers3,
  PenTool
} from 'lucide-react'

const services = [
  {
    number: '01',
    title: 'Web Development',
    description: 'High-performance websites that combine beautiful interfaces, intuitive experiences and powerful functionality.',
    details: ['Business Websites', 'Portfolio Websites', 'E-commerce Websites', 'Landing Pages'],
    icon: <Code2 />
  },
  {
    number: '02',
    title: 'UI / UX Design',
    description: 'Thoughtful digital interfaces designed around people, usability and seamless interactions.',
    details: ['Website UI Design', 'Mobile App Design', 'Wireframing', 'Prototyping'],
    icon: <Layers3 />
  },
  {
    number: '03',
    title: 'Branding & Design',
    description: 'Distinctive visual identities that give brands personality, consistency and recognition.',
    details: ['Logo Design', 'Brand Identity', 'Graphic Design', 'Marketing Creatives'],
    icon: <Palette />
  },
  {
    number: '04',
    title: 'Creative Media',
    description: 'Visual storytelling that transforms ideas into engaging digital content.',
    details: ['Video Editing', 'Motion Graphics', 'Promotional Videos', 'Social Media Content'],
    icon: <Clapperboard />
  },
  {
    number: '05',
    title: 'Digital Solutions',
    description: 'Practical digital tools and solutions designed to improve workflows and solve business challenges.',
    details: ['Business Automation', 'Digital Transformation', 'Workflow Solutions', 'Integrations'],
    icon: <Cpu />
  },
  {
    number: '06',
    title: 'Creative Production',
    description: 'Creative thinking and visual execution that bring concepts to life across digital platforms.',
    details: ['Creative Direction', 'Visual Concepts', 'Campaign Design', 'Digital Experiences'],
    icon: <PenTool />
  }
]

export default function Services() {
  return (
    <div className="services-page">

      <section className="page-hero services-hero">

        <div className="section-label">
          <span>01</span>
          <span>OUR CAPABILITIES</span>
        </div>

        <h1>
          What we create
          <br />
          <span className="text-orange">changes everything.</span>
        </h1>

        <p>
          A combination of creativity, design and technology.
          Different capabilities, one shared purpose:
          creating meaningful digital experiences.
        </p>

        <div className="services-hero-bottom">
          <span>DESIGN. DEVELOP. DELIVER.</span>
          <span>06 CORE CAPABILITIES</span>
        </div>

      </section>

      <section className="services-intro section-padding">

        <div className="section-label">
          <span>02</span>
          <span>WHAT WE BRING TO THE TABLE</span>
        </div>

        <h2>
          Ideas need the
          <span className="text-indigo"> right execution.</span>
        </h2>

        <p>
          We bring creative thinking and technical understanding
          together to help businesses and individuals turn their
          ideas into digital reality.
        </p>

      </section>

      <section className="service-list section-padding">

        <div className="section-label">
          <span>03</span>
          <span>OUR SERVICES</span>
        </div>

        <div className="service-detail-grid">

          {services.map((service) => (

            <article className="service-detail-card" key={service.number}>

              <div className="service-detail-top">
                <span>{service.number}</span>
                <div className="service-detail-icon">
                  {service.icon}
                </div>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.details.map((detail) => (
                  <span key={detail}>{detail}</span>
                ))}
              </div>

              <Link to="/contact" className="service-detail-link">
                Discuss a project <ArrowUpRight size={18} />
              </Link>

            </article>

          ))}

        </div>

      </section>

      <section className="services-philosophy">

        <div className="philosophy-content">

          <span>OUR APPROACH</span>

          <h2>
            Good ideas.
            <br />
            <span>Thoughtful execution.</span>
            <br />
            Meaningful results.
          </h2>

          <p>
            We believe technology should serve creativity,
            design should serve people and every project
            should have a purpose.
          </p>

        </div>

        <div className="philosophy-shape">
          <div className="philosophy-circle"></div>
          <div className="philosophy-square"></div>
        </div>

      </section>

      <section className="services-cta section-padding">

        <span>HAVE A CHALLENGE IN MIND?</span>

        <h2>
          Let's find
          <br />
          a way forward.
        </h2>

        <p>
          Tell us what you're imagining. We'll explore
          how we can bring it to life.
        </p>

        <Link to="/contact" className="button-primary">
          Start a project <ArrowUpRight size={19} />
        </Link>

      </section>

    </div>
  )
}
