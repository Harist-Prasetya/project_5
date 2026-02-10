import React from 'react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import '../styles/Nexus.css'

const Nexus = () => {
  const projects = [
    { title: "Project Alpha", type: "AI Core", status: "Active" },
    { title: "Neon City", type: "Infrastructure", status: "Building" },
    { title: "Cyber Soul", type: "Identity", status: "Beta" },
    { title: "Data Stream", type: "Analytics", status: "Active" },
  ]

  return (
    <div className="nexus-page container section">
      <div className="nexus-header">
        <h2>PROJECT NEXUS</h2>
        <p>Explore the active nodes in our network.</p>
      </div>

      <div className="filter-bar">
        <Button className="filter-btn active">ALL</Button>
        <Button className="filter-btn" variant="secondary">AI</Button>
        <Button className="filter-btn" variant="secondary">INFRA</Button>
        <Button className="filter-btn" variant="secondary">WEB3</Button>
      </div>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <Card key={i} title={p.title} className="project-card">
            <div className="project-status">
              <span className="status-indicator"></span>
              {p.status}
            </div>
            <p className="project-type">{p.type}</p>
            <div className="project-visual">
              <div className="scan-line"></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Nexus