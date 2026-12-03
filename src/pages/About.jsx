import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles, Target, Eye, Lightbulb } from 'lucide-react'

export default function About() {
  return (
    <div className="about-page">

      <section className="page-hero about-hero">
        <div className="section-label">
          <span>01</span>
          <span>ABOUT SINORA</span>
        </div>

        <h1>
          We believe in
          <br />
          <span className="text-indigo">what's possible.</span>
        </h1>

        <p>
          A creative technology studio driven by imagination,
          shaped by innovation and built around meaningful ideas.
        </p>

        <div className="about-hero-art">
          <div className="about-orb"></div>
          <span>THINK BEYOND.</span>
        </div>
      </section>

      <section className="about-story section-padding">
        <div className="section-label">
          <span>02</span>
          <span>OUR STORY</span>
        </div>

        <div className="about-story-content">
          <h2>
            Ideas deserve
            <br />
            <span className="text-orange">to become reality.</span>
          </h2>

          <p>
            SINORA was built around a simple belief:
            creativity and technology can work together
            to create something meaningful.
          </p>

          <p>
            We bring together design, digital experiences
            and technology to explore new possibilities.
            Our approach is curious, collaborative and
            focused on creating work with purpose.
          </p>
        </div>
      </section>

      <section className="about-purpose section-padding">
        <div className="purpose-card">
          <div className="purpose-icon">
            <Target size={28} />
          </div>

          <span>OUR MISSION</span>

          <h2>
            Turn imagination into
            <span> meaningful innovation.</span>
          </h2>

          <p>
            To create purposeful digital experiences and
            solutions that help ideas grow into something
            valuable.
          </p>
        </div>

        <div className="purpose-card purpose-highlight">
          <div className="purpose-icon">
            <Eye size={28} />
          </div>

          <span>OUR VISION</span>

          <h2>
            Build beyond
            <span> today's possibilities.</span>
          </h2>

          <p>
            To become a globally recognised creative
            technology studio known for originality,
            thoughtful design and innovation.
          </p>
        </div>
      </section>

      <section className="about-values section-padding">
        <div className="section-label">
          <span>03</span>
          <span>WHAT DRIVES US</span>
        </div>

        <h2>
          Our values.
          <br />
          <span className="text-indigo">Our foundation.</span>
        </h2>

        <div className="values-grid">
          {[
            {
              number: '01',
              title: 'Creativity',
              description: 'We explore ideas with curiosity and approach challenges from new perspectives.',
              icon: <Sparkles />
            },
            {
              number: '02',
              title: 'Innovation',
              description: 'We embrace new thinking and use technology to create better possibilities.',
              icon: <Lightbulb />
            },
            {
              number: '03',
              title: 'Purpose',
              description: 'We believe good work should solve problems and create meaningful value.',
              icon: <Target />
            }
          ].map((value) => (
            <article className="value-card" key={value.number}>
              <span>{value.number}</span>
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-belief">
        <span>OUR BELIEF</span>

        <h2>
          The future belongs
          <br />
          to those who
          <span> imagine it.</span>
        </h2>

        <div className="belief-mark">S.</div>
      </section>

      <section className="about-cta section-padding">
        <span>LET'S BUILD SOMETHING MEANINGFUL</span>

        <h2>
          Have an idea?
          <br />
          Let's explore it.
        </h2>

        <Link to="/contact" className="button-primary">
          Start a conversation <ArrowUpRight size={19} />
        </Link>
      </section>

    </div>
  )
}
