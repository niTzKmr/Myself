import { useState } from 'react'
import { FiArrowUpRight, FiCopy } from 'react-icons/fi'

const email = 'Nitishkr7970@gmail.com'
const profiles = [
  ['Instagram', 'https://www.instagram.com/nitz.kmr/'],
  ['LinkedIn', 'https://www.linkedin.com/in/nitish-kumar-686440351/'],
  ['GitHub', 'https://github.com/niTzKmr'],
]

export default function Contact() {
  const [status, setStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Email copied')
    } catch {
      setStatus('Select the email address above to copy it manually.')
    }
  }

  return (
    <section className="section container split" id="contact">
      <h2>Contact</h2>
      <div className="contact-content">
        <p className="headline">Let’s work together<span>.</span></p>
        <p>Tell me about your project and timeline. I’ll reply within 24 hours.</p>
        <div className="actions">
          <a className="button primary" href={'mailto:' + email}>{email} <FiArrowUpRight size={18} /></a>
          <button className="button" onClick={copyEmail}><FiCopy /> Copy email</button>
        </div>
        <p className="feedback" role="status">{status}</p>
      </div>
      <footer>
        <span>© {new Date().getFullYear()} nits.</span>
        <div>
          {profiles.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">{name} <FiArrowUpRight /></a>
          ))}
        </div>
      </footer>
    </section>
  )
}
