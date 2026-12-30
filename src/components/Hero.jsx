import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi'
import { FaPlay } from 'react-icons/fa'
import '../styles/Hero.css'

export default function Hero({ onPlay }) {
  return (
    <section className="hero" id="hero" aria-labelledby="title">
      <div className="container cover">
        <div className="intro">
          <h1 id="title"><img src="/portfolio.svg" alt="Portfolio" /></h1>
          <p>Video editor &amp; motion designer</p>
          <div className="actions">
            <button className="button primary" onClick={onPlay} aria-haspopup="dialog">
              <FaPlay aria-hidden="true" size={12} /> Watch showreel
            </button>
            <a href="#contact" className="button">Hire me <FiArrowUpRight aria-hidden="true" size={20} /></a>
          </div>
        </div>
        <button className="reel-stack" aria-label="Play showreel, 11 seconds" aria-haspopup="dialog" onClick={onPlay}>
          <img className="left-frame" src="/media/education.webp" alt="" />
          <img className="right-frame" src="/media/sharepost.webp" alt="" />
          <img className="main-frame" src="/media/apparel.webp" fetchpriority="high" alt="" />
        </button>
      </div>
      <div className="container cover-meta">
        <span>Ranchi, India</span>
        <span>{new Date().getFullYear()}</span>
        <a href="#work">Explore work <FiArrowDown aria-hidden="true" /></a>
      </div>
    </section>
  )
}
