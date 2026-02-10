import React from 'react'
import '../../styles/Button.css'

const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  return (
    <button 
      className={`cyber-btn ${variant} ${className}`} 
      onClick={onClick}
    >
      <span className="btn-content">{children}</span>
      <span className="btn-glitch"></span>
      <span className="btn-tag">_01</span>
    </button>
  )
}

export default Button