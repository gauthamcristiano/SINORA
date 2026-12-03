import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

const articles = [
  {
    number: '01',
    category: 'DESIGN',
    date: 'DESIGN THINKING',
    title: 'Why great design is more than just aesthetics.',
    description: 'Exploring how thoughtful design creates meaningful experiences beyond visual appeal.',
    style: 'insight-indigo'
  },
  {
    number: '02',
    category: 'TECHNOLOGY',
    date: 'DIGITAL FUTURE',
    title: 'The evolving relationship between creativity and technology.',
    description: 'Discovering how emerging technologies are changing the way we imagine and create.',
    style: 'insight-orange'
  },
  {
    number: '03',
    category: 'INNOVATION',
    date: 'NEW PERSPECTIVES',
    title: 'The power of thinking beyond conventional boundaries.',
    description: 'Why questioning the ordinary can lead to extraordinary possibilities.',
    style: 'insight-lime'
  },
  {
    number: '04',
    category: 'CREATIVITY',
    date: 'CREATIVE PROCESS',
    title: 'Turning an idea into something meaningful.',
    description: 'A closer look at the thinking and creative process behind building something new.',
    style: 'insight-dark'
  }
]

export default function Insights() {
  return (
    <div className="insights-page">

      <section className="page-hero insights-hero">

        <div className="section-label">
          <span>01</span>
          <span>THE SINORA JOURNAL</span>
        </div>

        <h1>
          Thoughts that
          <br />
          <span className="text-indigo">move ideas.</span>
        </h1>

        <p>
          Perspectives on creativity, design, technology
          and the possibilities shaping tomorrow.
        </p>

        <div className="insights-hero-bottom">
          <span>IDEAS WORTH EXPLORING</span>
          <ArrowRight size={19} />
        </div>

      </section>

      <section className="insights-intro section-padding">

        <div className="section-label">
          <span>02</span>
          <span>THINK. EXPLORE. DISCOVER.</span>
        </div>

        <h2>
          Curiosity creates
          <span className="text-orange"> possibilities.</span>
        </h2>

        <p>
          We believe ideas grow when they're explored.
          This is our space for sharing perspectives,
          creative thinking and emerging possibilities.
        </p>

      </section>

      <section className="articles-section section-padding">

        <div className="articles-heading">

          <div className="section-label">
            <span>03</span>
            <span>EXPLORE OUR THINKING</span>
          </div>

          <span className="article-count">04 / CONCEPT ARTICLES</span>

        </div>

        <div className="articles-grid">

          {articles.map(article => (

            <article className="article-card" key={article.number}>

              <div className={`article-visual ${article.style}`}>

                <span>{article.number}</span>

                <div className="article-art">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>

                <ArrowUpRight size={23} />

              </div>

              <div className="article-info">

                <span className="article-category">
                  {article.category}
                </span>

                <span className="article-date">
                  {article.date}
                </span>

                <h3>{article.title}</h3>

                <p>{article.description}</p>

              </div>

            </article>

          ))}

        </div>

        <p className="articles-note">
          Editorial concepts prepared for the SINORA journal.
          These are not published articles.
        </p>

      </section>

      <section className="insights-belief">

        <span>AN IDEA IS JUST THE BEGINNING.</span>

        <h2>
          Stay curious.
          <br />
          Keep creating.
          <br />
          <span>Never stop imagining.</span>
        </h2>

      </section>

      <section className="insights-cta section-padding">

        <span>HAVE A THOUGHT TO SHARE?</span>

        <h2>
          Let's start
          <br />
          a conversation.
        </h2>

        <Link to="/contact" className="button-primary">
          Connect with us <ArrowUpRight size={19} />
        </Link>

      </section>

    </div>
  )
}
