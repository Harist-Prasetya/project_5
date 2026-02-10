import React from 'react'
import Button from '../components/common/Button'
import '../styles/Contact.css'

const Contact = () => {
  return (
    <div className="contact-page container section">
      <div className="contact-grid">
        <div className="contact-info">
          <h2>INITIALIZE UPLINK</h2>
          <p>Ready to integrate? Transmit your data packet below.</p>
          
          <div className="info-item">
            <span className="icon">📍</span>
            <span>Neo-Tokyo, Sector 7</span>
          </div>
          <div className="info-item">
            <span className="icon">📧</span>
            <span>nexus@system.io</span>
          </div>
          <div className="info-item">
            <span className="icon">📡</span>
            <span>Freq: 104.55 Mhz</span>
          </div>
        </div>

        <form className="contact-form glass">
          <div className="form-group">
            <label>IDENTITY</label>
            <input type="text" placeholder="Enter User ID" />
          </div>
          <div className="form-group">
            <label>COMM CHANNEL</label>
            <input type="email" placeholder="Enter Email Protocol" />
          </div>
          <div className="form-group">
            <label>DATA PACKET</label>
            <textarea rows="5" placeholder="Enter Message Data..."></textarea>
          </div>
          <Button className="submit-btn">TRANSMIT</Button>
        </form>
      </div>
    </div>
  )
}

export default Contact