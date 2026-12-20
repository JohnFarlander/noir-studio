import { useState, type FormEvent } from 'react'
import { Wordmark } from './Nav'
type E = Partial<Record<'name' | 'email' | 'msg', string>>
export default function Contact() {
  const [err, setErr] = useState<E>({}); const [done, setDone] = useState(false)
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault(); const f = new FormData(ev.currentTarget)
    const name = String(f.get('name') || '').trim(), email = String(f.get('email') || '').trim(), msg = String(f.get('msg') || '').trim()
    const e: E = {}
    if (!name) e.name = 'Tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter an email like you@company.com.'
    if (msg.length < 20) e.msg = 'Give us at least 20 characters about the project.'
    setErr(e); if (!Object.keys(e).length) { setDone(true); ev.currentTarget.reset() }
  }
  const F = (id: keyof E, label: string, type = 'text') => (
    <div className="field"><label htmlFor={id}>{label}</label>
      {id === 'msg' ? <textarea id={id} name={id} rows={4} aria-invalid={!!err[id]} aria-describedby={`${id}e`} /> : <input id={id} name={id} type={type} aria-invalid={!!err[id]} aria-describedby={`${id}e`} />}
      <span id={`${id}e`} className="err" role="alert">{err[id]}</span></div>)
  return (<>
    <section id="contact" className="contact wrap" aria-labelledby="ct">
      <h2 id="ct" className="d">Tell us what you want to be different.</h2>
      <div className="contact-row">
        <div><a className="mail" href="mailto:hello@noir.studio">hello@noir.studio</a>
          <p className="soc"><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a> <a href="https://dribbble.com" target="_blank" rel="noreferrer">Dribbble</a> <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></p></div>
        <form noValidate onSubmit={submit}>
          {F('name', 'Your name')}{F('email', 'Email', 'email')}{F('msg', 'The project')}
          <button className="cta dark" type="submit">Send the brief</button>
          <p className="ok" role="status">{done && 'Sent. A real person replies within two working days.'}</p>
        </form>
      </div>
    </section>
    <footer className="foot wrap"><Wordmark />
      <nav aria-label="Footer"><a href="#work">Work</a><a href="#studio">Studio</a><a href="#services">Services</a><a href="#journal">Journal</a></nav>
      <span>Rua da Boavista 41, Lisbon</span><span>2026 NOIR Studio</span></footer>
  </>)
}
