import React from 'react'
import '../../styles/Card.css'

const Card = ({ children, className = '', title }) => {
  return (
    <div className={`cyber-card ${className}`}>
      <div className="card-corner top-left"></div>
      <div className="card-corner top-right"></div>
      <div className="card-corner bottom-left"></div>
      <div className="card-corner bottom-right"></div>
      
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">
        {children}
      </div>
    </div>
  )
}

export default Card