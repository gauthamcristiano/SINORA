import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Users, Lightbulb, Rocket, Heart } from 'lucide-react'

const values = [
  {
    icon: <Lightbulb />,
    title: 'Think Differently',
    description: 'We welcome curiosity, fresh perspectives and unconventional ideas.'
  },
  {
    icon: <Rocket />,
    title: 'Keep Evolving',
    description: 'We believe learning and experimentation are part of every journey.'
  },
  {
    icon: <Users />,
    title: 'Create Together',
    description: 'Great things happen when different minds work towards one vision.'
  },
  {
    icon: <Heart />,
    title: 'Make It Matter',
    description: 'We value meaningful contributions, thoughtful work and genuine collaboration.'
  }
]

export default function Careers() {
  return (
    <div className="careers-page">

      <section className="page-hero careers-hero">

        <div className="section-label">
          <span>01</span>
          <span>CAREERS AT SINORA</span>
        </div>

        <h1>
          Your ideas.
          <br />
          Your ambition.
          <br />
          <span className="text-indigo">Your future.</span>
        </h1>

        <p>
          We believe extraordinary work begins with curious minds.
          Join us in exploring possibilities and creating what comes next.
        </p>

        <a href="#opportunities" className="button-primary">
          Explore opportunities <ArrowUpRight size={19} />
        </a>

        <div className="careers-hero-mark">S.</div>

      </section>

      <section className="careers-intro section-padding">

        <div className="section-label">
          <span>02</span>
          <span>MORE THAN A WORKPLACE</span>
        </div>

        <h2>
          Build ideas.
          <br />
          <span className="text-orange">Build yourself.</span>
        </h2>

        <p>
          SINORA is built around creativity, technology and
          collaboration. We want to create an environment where
          people can explore ideas, develop their skills and
          contribute to meaningful projects.
        </p>

      </section>

      <section className="careers-values section-padding">

        <div className="section-label">
          <span>03</span>
          <span>OUR CULTURE</span>
        </div>

        <h2>
          What makes
          <span className="text-indigo"> us different.</span>
        </h2>

        <div className="careers-values-grid">

          {values.map((value, index) => (
            <article className="careers-value-card" key={value.title}>

              <span>0{index + 1}</span>

              <div className="careers-value-icon">
                {value.icon}
              </div>

              <h3>{value.title}</h3>

              <p>{value.description}</p>

            </article>
          ))}

        </div>

      </section>

      <section className="opportunities-section section-padding" id="opportunities">

        <div className="section-label">
          <span>04</span>
          <span>OPPORTUNITIES</span>
        </div>

        <h2>
          Find your
          <span className="text-orange"> place here.</span>
        </h2>

        <div className="opportunity-panel">

          <div>
            <span className="opportunity-status">OPEN APPLICATIONS</span>

            <h3>Let's grow together.</h3>

            <p>
              Interested in working with SINORA?
              We're open to connecting with creative,
              curious and passionate individuals.
            </p>
          </div>

          <a
            href="mailto:careers@sinora.in?subject=Career%20Opportunity%20at%20SINORA"
            className="opportunity-link"
          >
            Introduce yourself <ArrowUpRight size={20} />
          </a>

        </div>

        <p className="careers-note">
          Specific vacancies and recruitment timelines will be
          announced when opportunities become available.
        </p>

      </section>

      <section className="careers-cta">

        <span>YOUR NEXT CHAPTER STARTS HERE</span>

        <h2>
          Think you
          <br />
          belong here?
        </h2>

        <a
          href="mailto:careers@sinora.in"
          className="button-dark"
        >
          Get in touch <ArrowUpRight size={19} />
        </a>

      </section>

    </div>
  )
}
