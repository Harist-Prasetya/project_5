import React from 'react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import '../styles/Home.css'

const Home = ({ setCurrentPage }) => {
  return (
    <div className="home-container">
      <section className="hero-section container">
        <div className="hero-content">
          <div className="hero-badge">SYSTEM: ONLINE</div>
          <h1 className="glitch-text" data-text="DIGITAL NEXUS">
            YOUR NAME
          </h1>
          <h2 className="hero-subtitle">PUT YOUR SLOGAN HERE</h2>
          <p className="hero-desc">
            Enter a new dimension of digital interaction. We build decentralized. Lets Fly Together. 
            systems that bridge the gap between imagination and reality || This section is dedicated to your short bio.
          </p>
          <div className="hero-actions">
            <Button onClick={() => setCurrentPage('innovations')}>
              Explore System
            </Button>
            <Button variant="secondary" onClick={() => setCurrentPage('contact')}>
              Initialize Contact
            </Button>
          </div>
        </div>
        <div className="hero-visual hide-md">
          <div className="cyber-cube">
            <div className="cube-face front"></div>
            <div className="cube-face back"></div>
            <div className="cube-face right"></div>
            <div className="cube-face left"></div>
            <div className="cube-face top"></div>
            <div className="cube-face bottom"></div>
          </div>
        </div>
      </section>

      <section className="features-section container">
        <div className="section-header">
          <h3>CORE PROTOCOLS</h3>
          <div className="header-line"></div>
        </div>
        <div className="features-grid">
          <Card title="Quantum Speed">
            <p>Processing data at light speed with our proprietary neural engines.</p>
          </Card>
          <Card title="Cyber Security">
            <p>Military-grade encryption protecting your digital assets 24/7.</p>
          </Card>
          <Card title="Global Sync">
            <p>Real-time synchronization across the entire planetary network.</p>
          </Card>
        </div>
      </section>
    </div>
  )
}

export default Home