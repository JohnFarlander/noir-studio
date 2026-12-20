import { useEffect, useState } from 'react'
import { nav } from '../data'
export const Wordmark = () => <a href="#top" className="wm" aria-label="NOIR home">NO<i>I</i>R</a>
export default function Nav() {
  const [open, setOpen] = useState(false)
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return (
    <header className="nav">
      <Wordmark />
      <nav aria-label="Primary" className={open ? 'links open' : 'links'}>
        {nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
        <a href="#contact" className="cta" onClick={() => setOpen(false)}>Start a project</a>
      </nav>
      <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
  )
}
