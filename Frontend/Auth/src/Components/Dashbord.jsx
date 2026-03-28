 import React from 'react'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard-container">

      <div className="overlay"></div>

      <div className="dashboard-card">
        <h1 className="title">Welcome to Your Romantic Space ❤️</h1>
        <p className="subtitle">
          Where love, warmth, and soft elegance meet modern design.
        </p>

        <div className="card-section">
          <div className="romantic-card">
            <h3>🌹 Passion</h3>
            <p>Feel the warmth of deep red tones and smooth transitions.</p>
          </div>

          <div className="romantic-card">
            <h3>✨ Glow</h3>
            <p>Soft shadows and hover glow create an intimate atmosphere.</p>
          </div>

          <div className="romantic-card">
            <h3>💌 Connection</h3>
            <p>Every interaction feels smooth and emotionally alive.</p>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Dashboard