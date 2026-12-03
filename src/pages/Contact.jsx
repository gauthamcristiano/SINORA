import React, { useState } from 'react'
import {
  ArrowUpRight,
  Mail,
  Instagram,
  Linkedin,
  MapPin,
  Send
} from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(
      `New Project Enquiry from ${form.name}`
    )

    const body = encodeURIComponent(`
Name: ${form.name}
Email: ${form.email}
Company: ${form.company}
Service: ${form.service}

Project Details:
${form.message}
    `)

    window.location.href =
      `mailto:hello@sinora.in?subject=${subject}&body=${body}`

    setSubmitted(true)
  }

  return (
    <div className="contact-page">

      <section className="contact-hero">

        <div className="section-label">
          <span>01</span>
          <span>GET IN TOUCH</span>
        </div>

        <h1>
          Let's make
          <br />
          <span className="text-indigo">something happen.</span>
        </h1>

        <p>
          Every great project begins with a conversation.
          Tell us what you're imagining.
        </p>

        <div className="contact-hero-mark">S.</div>

      </section>

      <section className="contact-main section-padding">

        <div className="contact-info">

          <span className="contact-label">
            START A CONVERSATION
          </span>

          <h2>
            Have an idea?
            <br />
            <span className="text-orange">We're listening.</span>
          </h2>

          <p>
            Whether you have a project in mind, a question
            or simply want to explore possibilities,
            we'd love to hear from you.
          </p>

          <div className="contact-detail">

            <Mail size={21} />

            <div>
              <span>EMAIL US</span>
              <a href="mailto:hello@sinora.in">
                hello@sinora.in
              </a>
            </div>

          </div>

          <div className="contact-detail">

            <MapPin size={21} />

            <div>
              <span>OUR APPROACH</span>
              <p>Ideas without boundaries.</p>
            </div>

          </div>

          <div className="contact-socials">

            <a href="#" aria-label="Instagram">
              <Instagram size={20} />
            </a>

            <a href="#" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>

          </div>

        </div>

        <div className="contact-form-wrapper">

          <div className="form-heading">
            <span>PROJECT ENQUIRY</span>
            <h3>Tell us about your idea.</h3>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">YOUR NAME *</label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">EMAIL ADDRESS *</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-group">

              <label htmlFor="company">COMPANY / ORGANISATION</label>

              <input
                id="company"
                name="company"
                type="text"
                placeholder="Your company name"
                value={form.company}
                onChange={handleChange}
              />

            </div>

            <div className="form-group">

              <label htmlFor="service">WHAT DO YOU NEED?</label>

              <select
                id="service"
                name="service"
                value={form.service}
                onChange={handleChange}
              >
                <option value="">Select a service</option>
                <option value="Web Development">Web Development</option>
                <option value="UI/UX Design">UI / UX Design</option>
                <option value="Branding">Branding & Design</option>
                <option value="Creative Media">Creative Media</option>
                <option value="Digital Solutions">Digital Solutions</option>
                <option value="Other">Something Else</option>
              </select>

            </div>

            <div className="form-group">

              <label htmlFor="message">TELL US ABOUT YOUR IDEA *</label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell us a little about your project..."
                value={form.message}
                onChange={handleChange}
                required
              />

            </div>

            <button type="submit" className="form-submit">
              {submitted ? 'OPENING EMAIL APP' : 'SEND ENQUIRY'}
              <Send size={18} />
            </button>

            <p className="form-note">
              Your email application will open with your enquiry
              prepared. You can review and send it there.
            </p>

          </form>

        </div>

      </section>

      <section className="contact-bottom">

        <span>THE NEXT BIG THING STARTS WITH AN IDEA.</span>

        <h2>
          Let's create
          <br />
          <span>what's next.</span>
        </h2>

        <a href="mailto:hello@sinora.in" className="button-dark">
          Email SINORA <ArrowUpRight size={20} />
        </a>

      </section>

    </div>
  )
}
