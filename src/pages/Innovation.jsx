import React from 'react'
import Card from '../components/common/Card'
import '../styles/Innovations.css'

const Innovations = () => {
  return (
    <div className="innovations-page container section">
      <h2 className="page-title">INNOVATION MATRIX</h2>
      
      <div className="timeline-container">
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>PHASE 1: GENESIS</h3>
            <p>Foundation laid for the neural network architecture.</p>
          </div>
        </div>
        <div className="timeline-item right">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>PHASE 2: AWAKENING</h3>
            <p>AI integration and autonomous protocol activation.</p>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>PHASE 3: EXPANSION</h3>
            <p>Global node deployment and quantum bridging.</p>
          </div>
        </div>
      </div>

      <div className="tech-grid">
        <Card title="Neural AI" className="tech-card">
          <div className="tech-icon">🧠</div>
          <p>Self-learning algorithms that adapt to user behavior patterns.</p>
        </Card>
        <Card title="Block-Net" className="tech-card">
          <div className="tech-icon">🔗</div>
          <p>Decentralized storage with redundant shading protocols.</p>
        </Card>
        <Card title="Holo-UI" className="tech-card">
          <div className="tech-icon">👁️</div>
          <p>Next-gen interfaces projected directly into visual cortex.</p>
        </Card>
      </div>
    </div>
  )
}

export default Innovations