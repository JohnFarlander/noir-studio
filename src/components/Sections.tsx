import { useState } from 'react'
import { services, steps, posts } from '../data'
import Reveal from './Reveal'

export const Hero = () => (
  <section id="top" className="hero wrap">
    <h1 className="d">We make digital feel different.</h1>
    <div className="hero-row">
      <p className="lede">NOIR is a nine-person studio that builds brands, sites and campaigns for people tired of looking like their competitors. We sweat the details so you can skip the meeting about them.</p>
      <a href="#work" className="cta big">See the work</a>
      <dl className="meta"><dt>Studio</dt><dd>Independent, founded 2019</dd><dt>Based</dt><dd>Lisbon and remote</dd><dt>Booking</dt><dd>Two slots open for Q1 2027</dd></dl>
      <div className="poster" aria-hidden="true"><span>N</span><b>Index 2019 to 2026</b></div>
    </div>
  </section>
)

const works = [
  ['halden','Halden Tea','Brand identity','2026','A 140-year-old tea house, redrawn around a single oversized H.','H'],
  ['atlas','Field Notes Atlas','Digital experience','2025','An interactive archive of 4,000 handwritten surveyor notes.',''],
  ['orrery','Maison Orrery','Art direction','2025','Campaign imagery for a Paris watchmaker, shot on one table.','Aa'],
  ['kiln','Kiln','Creative development','2024','A ceramics marketplace with a checkout that feels like pottery.','</>'],
]
export const Work = () => (
  <section id="work" className="work wrap" aria-labelledby="wt">
    <h2 id="wt" className="sec-title">Selected work</h2>
    {works.map(([k, n, c, y, d, g]) => (
      <a href="#contact" key={k} className={`proj ${k}`} aria-label={`${n}, ${c}, ${y}`}>
        <div className="art" aria-hidden="true">
          {k === 'atlas' ? [88, 62, 74, 40, 95, 55, 30].map((w, i) => <i key={i} style={{ width: `${w}%` }} />) : <span>{g}</span>}
          <em className="tag">View project</em>
        </div>
        <div className="cap"><h3>{n}</h3><p>{d}</p><small>{c}, {y}</small></div>
      </a>
    ))}
  </section>
)

export const Studio = () => (
  <section id="studio" className="studio wrap" aria-labelledby="st">
    <Reveal><h2 id="st" className="d">Brands should be made by people who have to live with them.</h2></Reveal>
    <div className="cols">
      <p>We are designers, writers and engineers who share one desk and one opinion: most digital work fails on taste, not technology.</p>
      <p>So we stay small, work with few clients at a time, and put a senior person on every pixel. You will never meet a pitch team that disappears after signing.</p>
    </div>
  </section>
)

export const Services = () => {
  const [a, setA] = useState(0)
  return (
    <section id="services" className="services wrap" aria-labelledby="sv">
      <h2 id="sv" className="sec-title">What we do</h2>
      <ul>{services.map(([t, d], i) => (
        <li key={t} className={a === i ? 'on' : ''} onMouseEnter={() => setA(i)}>
          <button aria-expanded={a === i} aria-controls={`s${i}`} onClick={() => setA(i)} onFocus={() => setA(i)}>{t}</button>
          <div id={`s${i}`} className="panel"><p>{d}</p></div>
        </li>))}
      </ul>
    </section>
  )
}

export const Process = () => (
  <section className="process wrap" aria-labelledby="pt">
    <div className="pin"><h2 id="pt" className="sec-title">How a project runs</h2><p>Typically twelve weeks, start to handover.</p></div>
    <ol>{steps.map(([t, d], i) => (
      <li key={t}><Reveal className="step"><span className="n">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal></li>))}
    </ol>
  </section>
)

export const Journal = () => (
  <section id="journal" className="journal wrap" aria-labelledby="jt">
    <h2 id="jt" className="sec-title">Journal</h2>
    <div className="posts">{posts.map(([c, t, d, r, dt], i) => (
      <article key={t} className={`post p${i}`}>
        <small>{c}. {dt}. {r} read</small>
        <h3>{t}</h3><p>{d}</p>
        <a href="#contact">Discuss this with us</a>
      </article>))}
    </div>
  </section>
)
