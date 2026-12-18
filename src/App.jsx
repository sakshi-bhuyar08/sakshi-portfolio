import { useEffect, useState } from 'react'
import photo from './assets/photo.jpg'
import RuralShot from './components/RuralShot'
import EvShot from './components/EvShot'
import { links, projects, skills, journey } from './data'

const shots = { rural: RuralShot, ev: EvShot }
const navItems = [
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
]

function GithubIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className={open ? 'open' : ''}>
      <div className="wrap">
        <a className="logo" href="#top">Sakshi.dev</a>
        <ul>
          {navItems.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <a className="btn primary" style={{ padding: '9px 20px' }} href="#contact">Hire me</a>
        <button className="menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="orb o1" /><div className="orb o2" /><div className="orb o3" />
      <div className="wrap">
        <div>
          <span className="hello">Open to Java and software engineering roles</span>
          <h1>Hi, I’m Sakshi. I build <span className="grad">scalable, well-tested</span> Java applications.</h1>
          <p className="lead">Java full stack developer and MCA student from Amravati. I work with Spring Boot, microservices and React, and I like adding AI features that still work when the AI doesn’t.</p>
          <div className="cta">
            <a className="btn primary" href="#projects">View my projects</a>
            <a className="btn ghost" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="photo">
          <div className="frame"><img src={photo} alt="Sakshi Bhuyar" /></div>
          <span className="chip a">Java 17 · Spring Boot</span>
          <span className="chip b">React.js</span>
        </div>
      </div>
    </header>
  )
}

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="head rv"><h2>Selected projects</h2><p>Two projects that show how I design, build and test software end to end.</p></div>
        <div className="projects">
          {projects.map((p) => {
            const Shot = shots[p.shot]
            return (
              <article className="card rv" key={p.title}>
                <div className="shot">
                  <div className="bar"><i /><i /><i /><em>{p.site}</em></div>
                  <Shot />
                </div>
                <div className="body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  <a className="btn ghost gh" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
                    <GithubIcon />GitHub
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="wrap">
        <div className="head rv"><h2>What I work with</h2><p>The tools I use to build and ship dependable software.</p></div>
        <div className="skills">
          {skills.map((s) => (
            <div className="skill rv" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey">
      <div className="wrap">
        <div className="head rv"><h2>Experience and education</h2><p>Where I’ve been learning and building.</p></div>
        <div className="skills three">
          {journey.map((j) => (
            <div className="skill rv" key={j.title}>
              <h3>{j.title}</h3><small>{j.sub}</small>
              <ul>{j.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="alt">
      <div className="wrap">
        <div className="contact rv">
          <h2>Let’s work together</h2>
          <p>I’m looking for a Java or software engineering role. Send me a message, or call {links.phone}.</p>
          <div className="row">
            <a className="btn" href={`mailto:${links.email}`}>Email me</a>
            <a className="btn o" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn o" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <Journey />
      <Contact />
      <footer>© 2026 Sakshi Bhuyar · {links.email}</footer>
    </>
  )
}
