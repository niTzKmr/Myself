import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Player, Work } from './components/Work'
import Contact from './components/Contact'
import './App.css'

function App() {
  const [playing, setPlaying] = useState(null)

  return (
    <>
      <a className="skip" href="#work">Skip to selected work</a>
      <Navbar />
      <main>
        <Hero onPlay={() => setPlaying({ title: 'Showreel' })} />
        <Work onPlay={setPlaying} />
        <section className="section container split" id="about">
          <h2>About me</h2>
          <div>
            <p className="bio">I’m Nitish Kumar, a video editor and designer based in Ranchi, India. I work with creators and brands to turn interviews, product demos and raw footage into short stories.</p>
            <div className="stats">
              <p><strong>2+</strong> Years editing</p>
              <p><strong>30+</strong> Projects completed</p>
            </div>
          </div>
        </section>
        <section className="section container split" id="skills">
          <h2>Skills</h2>
          <dl>
            <div><dt>Video editing &amp; color grading</dt><dd>Premiere Pro, DaVinci Resolve</dd></div>
            <div><dt>Motion graphics</dt><dd>After Effects, Illustrator, Blender</dd></div>
            <div><dt>Visual design &amp; web development</dt><dd>Figma, Photoshop, Lightroom, React, VS Code</dd></div>
          </dl>
        </section>
        <Contact />
      </main>
      {playing && <Player project={playing} onClose={() => setPlaying(null)} />}
    </>
  )
}

export default App
