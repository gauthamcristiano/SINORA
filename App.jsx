import React, { useEffect, useRef, useState } from 'react'
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Asterisk, Menu, X, Sparkles, MoveUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  ['01', 'Digital experiences', 'Websites and digital products built to make every interaction count.', '01 / DESIGN + DEVELOPMENT'],
  ['02', 'Brand & identity', 'Distinctive identities that give ambitious ideas a voice and a point of view.', '02 / STRATEGY + DESIGN'],
  ['03', 'Creative production', 'Visual stories, motion and content made to move people.', '03 / CONTENT + MOTION'],
  ['04', 'Technology solutions', 'Thoughtful digital tools that make work simpler, smarter and more useful.', '04 / BUILD + INNOVATION']
]
const projects = [
  { n: '01', name: 'Arovia Pharma', type: 'Digital presence / Web', color: 'project-indigo', tag: 'HEALTHCARE' },
  { n: '02', name: 'The Daily Brew', type: 'Digital experience / Web', color: 'project-orange', tag: 'EDITORIAL' },
  { n: '03', name: 'Future in Form', type: 'Brand exploration / Concept', color: 'project-lime', tag: 'IDENTITY' }
]
const nav = [['Home','/'],['About','/about'],['Services','/services'],['Work','/work'],['Careers','/careers'],['Insights','/insights'],['Contact','/contact']]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}
function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  return <header className="header">
    <Link to="/" className="wordmark" aria-label="SINORA home">SIN<span>O</span>RA<span className="wordmark-dot">.</span></Link>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      {nav.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
      <Link className="nav-cta" to="/contact">Let's talk <ArrowUpRight size={15}/></Link>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>
}
function Footer() {
  return <footer className="footer">
    <div className="footer-top"><div><div className="wordmark footer-logo">SIN<span>O</span>RA<span className="wordmark-dot">.</span></div><p>Ideas deserve to go further.<br/>Let's build what's next.</p></div><Link to="/contact" className="footer-big">HAVE A GOOD<br/><em>IDEA?</em> <ArrowUpRight/></Link></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} SINORA. All rights reserved.</span><span>IMAGINE. INNOVATE. INSPIRE.</span><div><a href="mailto:hello@sinora.studio">EMAIL</a><a href="#top">BACK TO TOP ↑</a></div></div>
  </footer>
}
function Reveal({ children, className='' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: .85, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
    }, el)
    return () => ctx.revert()
  }, [])
  return <div ref={ref} className={className}>{children}</div>
}
function Orb() {
  return <div className="orb-scene" aria-hidden="true">
    <div className="orb orb-main"><div className="orb-shine"/></div>
    <div className="orb orb-small"/>
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
    <span className="orb-cross cross-one">✳</span><span className="orb-cross cross-two">✳</span>
    <span className="orb-label">IDEAS IN MOTION / 001</span>
  </div>
}
function Home() {
  return <>
    <main>
      <section className="hero dark-section">
        <div className="hero-grid"/>
        <div className="hero-meta"><span>INDEPENDENT CREATIVE TECHNOLOGY STUDIO</span><span>BASED ON IDEAS. BUILT FOR WHAT'S NEXT.</span></div>
        <div className="hero-content">
          <Reveal><p className="eyebrow"><span className="eyebrow-dot"/> IMAGINE. INNOVATE. INSPIRE.</p></Reveal>
          <h1 className="hero-title"><span>WE CREATE</span><span className="title-second">WHAT'S <i>NEXT.</i></span></h1>
          <div className="hero-bottom"><p>We bring creativity and technology together to shape meaningful digital experiences for ambitious people and businesses.</p><Link to="/work" className="round-link">EXPLORE<br/>OUR WORK <ArrowDownRight/></Link></div>
        </div>
        <Orb/>
        <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><div/></div>
      </section>

      <section className="manifesto section-pad">
        <div className="section-kicker"><span>01 / THE POINT OF VIEW</span><span>CREATIVITY WITH INTENTION</span></div>
        <Reveal><h2>GOOD IDEAS<br/>DON'T <span>STAY</span><br/><span className="outline-text">IDEAS.</span></h2></Reveal>
        <div className="manifesto-bottom"><p>They become experiences. Brands. Products. Possibilities. We turn the spark of an idea into something people can see, use and remember.</p><span className="asterisk"><Asterisk size={70}/></span></div>
      </section>

      <section className="services-section section-pad">
        <div className="section-kicker"><span>02 / WHAT WE DO</span><span>THINK IT. MAKE IT. MOVE IT.</span></div>
        <div className="section-heading"><Reveal><h2>BUILT AT THE<br/><em>INTERSECTION</em><br/>OF IDEAS.</h2></Reveal><p>From the first sketch to the final interaction, we connect the dots between creative thinking and useful technology.</p></div>
        <div className="service-list">{services.map(([n,title,desc,meta]) => <Link to="/services" className="service-row" key={n}><span className="service-num">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="service-meta">{meta}</span><ArrowUpRight className="service-arrow"/></Link>)}</div>
      </section>

      <section className="work-section section-pad dark-section">
        <div className="section-kicker"><span>03 / SELECTED WORK</span><span>MADE WITH PURPOSE</span></div>
        <div className="work-heading"><Reveal><h2>LESS TALK.<br/><span>MORE</span> <em>MAKING.</em></h2></Reveal><Link to="/work" className="text-link">VIEW ALL PROJECTS <ArrowUpRight size={17}/></Link></div>
        <div className="project-grid">{projects.map((p,i)=><Link to="/work" className={`project-card ${p.color}`} key={p.n}><div className="project-art"><span className="project-tag">{p.tag}</span><div className="project-shape">{i===0?'A':i===1?'B':'S'}</div><span className="project-index">{p.n} / 03</span><ArrowUpRight className="project-open"/></div><div className="project-info"><div><h3>{p.name}</h3><p>{p.type}</p></div><span>VIEW PROJECT ↗</span></div></Link>)}</div>
        <p className="sample-note">Selected work includes concept and demonstration projects. Case-study details will be updated as projects are approved for publication.</p>
      </section>

      <section className="process-section section-pad">
        <div className="section-kicker"><span>04 / HOW WE MOVE</span><span>FROM FIRST THOUGHT TO FINISHED THING</span></div>
        <Reveal><h2>MAKE IT<br/><span className="outline-text">MEAN SOMETHING.</span></h2></Reveal>
        <div className="process-grid">{[['01','Discover','Listen closely. Find the real challenge and the opportunity inside it.'],['02','Shape','Turn the insight into a clear direction, plan and creative system.'],['03','Create','Bring the idea to life with considered design and technology.'],['04','Deliver','Refine, launch and make sure the details work in the real world.']].map(x=><div className="process-item" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div>
      </section>

      <section className="cta-section">
        <div className="cta-spark">✳</div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>LET'S MAKE<br/><em>IT MATTER.</em></h2><Link to="/contact" className="pill-button">START A CONVERSATION <ArrowUpRight size={17}/></Link>
      </section>
    </main>
  </>
}
function PageHero({kicker,title,accent,desc}) { return <section className="page-hero dark-section"><p className="eyebrow"><span className="eyebrow-dot"/>{kicker}</p><h1>{title}<br/><em>{accent}</em></h1><p className="page-intro">{desc}</p><div className="page-hero-mark">S<span>.</span></div></section> }
function About() {
  return <><PageHero kicker="A LITTLE ABOUT US" title="CURIOUS BY" accent="NATURE." desc="SINORA is a creative technology studio built around a simple belief: good ideas deserve thoughtful execution."/><section className="section-pad inner-content"><div className="section-kicker"><span>OUR BELIEF</span><span>CREATIVITY + TECHNOLOGY</span></div><Reveal><h2>WE MAKE THE<br/><em>COMPLEX</em> FEEL<br/>POSSIBLE.</h2></Reveal><div className="two-col-copy"><p>We bring together creative thinking, design and technology to help turn ideas into useful, memorable digital experiences.</p><p>We are building SINORA with curiosity, care and a commitment to getting the details right. Our ambition is global; our approach starts with listening, learning and making.</p></div></section><section className="values-band"><div><span>OUR NORTH STAR</span><h2>IMAGINE.<br/>INNOVATE.<br/><em>INSPIRE.</em></h2></div><p>Three words. One way of working: stay curious, challenge the expected and make things that move people forward.</p></section></>
}
function Services() {
  return <><PageHero kicker="WHAT WE BRING TO THE TABLE" title="IDEAS INTO" accent="ACTION." desc="A connected set of creative and digital capabilities, shaped around what your next chapter needs."/><section className="section-pad inner-content"><div className="section-kicker"><span>OUR CAPABILITIES</span><span>THOUGHTFUL BY DESIGN</span></div><div className="service-detail-list">{services.map(([n,t,d,m])=><article className="service-detail" key={n}><span>{n} / CAPABILITY</span><h2>{t}</h2><p>{d}</p><small>{m}</small></article>)}</div><p className="honest-note">Our capabilities will grow with the studio. Get in touch to discuss a project and confirm current availability.</p></section></>
}
function Work() {
  return <><PageHero kicker="A FEW THINGS IN THE MAKING" title="WORK THAT" accent="SPEAKS." desc="A growing collection of digital experiences, creative explorations and ideas brought to life."/><section className="section-pad inner-content"><div className="section-kicker"><span>SELECTED PROJECTS</span><span>EXPLORATION / EXECUTION</span></div><div className="project-grid inner-projects">{projects.map((p,i)=><article className={`project-card ${p.color}`} key={p.n}><div className="project-art"><span className="project-tag">{p.tag}</span><div className="project-shape">{i===0?'A':i===1?'B':'S'}</div><span className="project-index">{p.n} / 03</span></div><div className="project-info"><div><h3>{p.name}</h3><p>{p.type}</p></div><span>PROJECT PREVIEW</span></div></article>)}</div><p className="sample-note light-note">Some entries are portfolio placeholders or concept explorations. Replace them with approved project information and visuals before launch.</p></section></>
}
function Careers() {
  return <><PageHero kicker="GROW WITH US" title="MAKE ROOM" accent="FOR IDEAS." desc="We believe good work comes from curious minds, generous collaboration and the courage to keep learning."/><section className="section-pad inner-content"><div className="section-kicker"><span>WORK WITH SINORA</span><span>OPEN MINDS WELCOME</span></div><Reveal><h2>BRING YOUR<br/><em>POINT OF VIEW.</em></h2></Reveal><div className="two-col-copy"><p>We're building a studio where people can experiment, take ownership and make meaningful work together.</p><p>There are no advertised vacancies on this page right now. If you'd like to introduce yourself, send a short note and a link to your work.</p></div><a className="pill-button dark-pill" href="mailto:careers@sinora.studio?subject=Introduction%20to%20SINORA">INTRODUCE YOURSELF <ArrowUpRight size={17}/></a></section></>
}
function Insights() {
  const articles = [['01','The value of a clear digital first impression','DESIGN / 5 MIN READ'],['02','Why useful experiences beat visual noise','DIGITAL / 4 MIN READ'],['03','Making space for better ideas','CREATIVITY / 3 MIN READ']]
  return <><PageHero kicker="THOUGHTS, NOTES & CURIOSITY" title="IDEAS WORTH" accent="SHARING." desc="A journal for the questions, observations and creative thinking that shape how we work."/><section className="section-pad inner-content"><div className="section-kicker"><span>THE SINORA JOURNAL</span><span>NOTES FROM THE STUDIO</span></div><div className="article-list">{articles.map(a=><article className="article-row" key={a[0]}><span>{a[0]}</span><div><small>{a[2]}</small><h2>{a[1]}</h2></div><span className="article-arrow">↗</span></article>)}</div><p className="honest-note">These are editorial placeholders. Replace them with original articles before publishing.</p></section></>
}
function Contact() {
  const [sent,setSent] = useState(false)
  const [form,setForm] = useState({name:'',email:'',company:'',service:'',message:''})
  const update = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = e => { e.preventDefault(); setSent(true) }
  return <><PageHero kicker="YOUR NEXT CHAPTER STARTS HERE" title="LET'S MAKE" accent="IT HAPPEN." desc="Have a project, a question or a big idea taking shape? Tell us a little about it."/><section className="section-pad contact-layout"><div><div className="section-kicker"><span>START A CONVERSATION</span><span>WE'RE LISTENING</span></div><h2>GOOD THINGS<br/>START WITH<br/><em>HELLO.</em></h2><a className="contact-email" href="mailto:hello@sinora.studio">hello@sinora.studio ↗</a><p className="form-note">Replace this sample email with your official business email before launch.</p></div><form className="contact-form" onSubmit={submit}><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="What should we call you?"/></label><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label><label>Company <span>(optional)</span><input name="company" value={form.company} onChange={update} placeholder="Your company"/></label><label>What do you need?<select name="service" value={form.service} onChange={update}><option value="">Choose a service</option><option>Website / Digital Experience</option><option>Branding / Design</option><option>Creative Production</option><option>Technology Solution</option><option>Something else</option></select></label><label>Tell us about it<textarea required rows="4" name="message" value={form.message} onChange={update} placeholder="A little about your idea, goals and timeline..."/></label><button className="pill-button dark-pill" type="submit">PREVIEW ENQUIRY <ArrowUpRight size={17}/></button>{sent && <p className="form-note success">Thanks, {form.name}. This is a front-end demo form and does not send data yet. Connect a form backend before launch.</p>}</form></section></>
}
function App() {
  return <><ScrollToTop/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/work" element={<Work/>}/><Route path="/careers" element={<Careers/>}/><Route path="/insights" element={<Insights/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<PageHero kicker="404 / PAGE NOT FOUND" title="NOT ALL WHO" accent="WANDER..." desc="This page doesn't exist. Head back home and keep exploring."/>}/></Routes><Footer/></>
}
export default App
