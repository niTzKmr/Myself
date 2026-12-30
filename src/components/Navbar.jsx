import { useRef, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import '../styles/Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function closeOnEscape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header onKeyDown={closeOnEscape} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <nav className="container" aria-label="Main">
        <a href="#hero" className="wordmark" aria-label="Nits home" onClick={() => setOpen(false)}>
          <span className="spark" aria-hidden="true">
            {[0, 30, 60, 90, 120, 150].map(angle => (
              <i key={angle} style={{ transform: 'rotate(' + angle + 'deg)' }} />
            ))}
          </span>
          nits.
        </a>
        <button className="menu-toggle" ref={toggle} aria-expanded={open} aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div className="nav-links" id="nav-links" data-open={open}>
          {['Work', 'About', 'Skills', 'Contact'].map(label => (
            <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a className="availability" href="#contact" onClick={() => setOpen(false)}>
          <span />Available for work
        </a>
      </nav>
    </header>
  )
}
