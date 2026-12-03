import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

const projects = [
  {
    id: '01',
    title: 'Digital Experiences',
    category: 'Web Development',
    type: 'Digital',
    description: 'Building engaging digital platforms with purpose and personality.',
    visual: 'work-indigo'
  },
  {
    id: '02',
    title: 'Visual Identity',
    category: 'Branding & Design',
    type: 'Branding',
    description: 'Creating distinctive visual languages for modern brands.',
    visual: 'work-orange'
  },
  {
    id: '03',
    title: 'Motion Stories',
    category: 'Creative Media',
    type: 'Creative',
    description: 'Exploring storytelling through movement and visual expression.',
    visual: 'work-lime'
  },
  {
    id: '04',
    title: 'Future Interfaces',
    category: 'UI / UX Design',
    type: 'Digital',
    description: 'Exploring intuitive interactions and next-generation interfaces.',
    visual: 'work-dark'
  },
  {
    id: '05',
    title: 'Creative Campaigns',
    category: 'Graphic Design',
    type: 'Branding',
    description: 'Developing visual concepts that communicate ideas clearly.',
    visual: 'work-white'
  },
  {
    id: '06',
    title: 'Beyond Pixels',
    category: 'Digital Innovation',
    type: 'Creative',
    description: 'Imagining new possibilities at the intersection of design and technology.',
    visual: 'work-purple'
  }
]

const filters = ['All', 'Digital', 'Branding', 'Creative']

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(project => project.type === activeFilter)

  return (
    <div className="work-page">

      <section className="page-hero work-hero">

        <div className="section-label">
          <span>01</span>
          <span>THE CREATIVE PLAYGROUND</span>
        </div>

        <h1>
          Ideas in
          <br />
          <span className="text-indigo">action.</span>
        </h1>

        <p>
          A collection of creative directions, digital concepts
          and possibilities that reflect the SINORA mindset.
        </p>

        <div className="work-hero-bottom">
          <span>EXPLORE OUR CREATIVE WORLD</span>
          <ArrowDownRight size={20} />
        </div>

      </section>

      <section className="work-intro section-padding">

        <div className="section-label">
          <span>02</span>
          <span>SELECTED DIRECTIONS</span>
        </div>

        <h2>
          Every idea starts
          <span className="text-orange"> somewhere.</span>
        </h2>

        <p>
          Explore our creative directions across digital
          experiences, brand identity and visual storytelling.
        </p>

      </section>

      <section className="portfolio-section section-padding">

        <div className="portfolio-toolbar">

          <div className="section-label">
            <span>03</span>
            <span>EXPLORE THE COLLECTION</span>
          </div>

          <div className="portfolio-filters">
            {filters.map(filter => (
              <button
                key={filter}
                className={activeFilter === filter ? 'filter-active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

        </div>

        <div className="portfolio-grid">

          {filteredProjects.map(project => (

            <article className="portfolio-card" key={project.id}>

              <div className={`portfolio-visual ${project.visual}`}>

                <span className="portfolio-number">
                  {project.id}
                </span>

                <div className="portfolio-art">
                  <div className="portfolio-art-shape"></div>
                  <div className="portfolio-art-inner"></div>
                </div>

                <span className="portfolio-open">
                  <ArrowUpRight size={23} />
                </span>

              </div>

              <div className="portfolio-info">

                <span>{project.category}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

              </div>

            </article>

          ))}

        </div>

        <p className="portfolio-disclaimer">
          These are conceptual creative showcases, not representations
          of completed client projects.
        </p>

      </section>

      <section className="work-belief">

        <span>THE SINORA MINDSET</span>

        <h2>
          Don't just
          <br />
          make things.
          <br />
          <span>Make them matter.</span>
        </h2>

        <div className="work-belief-mark">S</div>

      </section>

      <section className="work-cta section-padding">

        <span>HAVE AN IDEA WORTH EXPLORING?</span>

        <h2>
          Your idea.
          <br />
          Our next creation.
        </h2>

        <Link to="/contact" className="button-primary">
          Let's collaborate <ArrowUpRight size={19} />
        </Link>

      </section>

    </div>
  )
}
