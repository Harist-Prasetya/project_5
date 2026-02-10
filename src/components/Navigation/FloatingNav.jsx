import React, { useState } from 'react'
import '../../styles/Navigation.css'

const FloatingNav = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'HOME', icon: '⌂' },
    { id: 'innovations', label: 'INNOVATIONS', icon: '⚡' },
    { id: 'nexus', label: 'NEXUS', icon: '◈' },
    { id: 'contact', label: 'CONTACT', icon: '✉' },
  ]

  return (
    <>
      <div className={`nav-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)} />
      
      {/* Orbital Toggle Button */}
      <div className="nav-orb-container" onClick={() => setIsOpen(!isOpen)}>
        <div className={`nav-orb ${isOpen ? 'active' : ''}`}>
          <div className="orb-ring"></div>
          <div className="orb-core"></div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className={`floating-nav ${isOpen ? 'active' : ''}`}>
        <div className="nav-header">
          <span>SYSTEM_NAV</span>
          <div className="status-dot"></div>
        </div>
        
        <ul className="nav-list">
          {navItems.map((item) => (
            <li 
              key={item.id}
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => {
                setCurrentPage(item.id)
                setIsOpen(false)
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              <div className="nav-line"></div>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export default FloatingNav