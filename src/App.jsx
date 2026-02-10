import { useState } from 'react'
import './App.css'
import FloatingNav from './components/Navigation/FloatingNav'
import ParticleField from './components/Particles/ParticleField'
import GridBg from './components/GridBackground/GridBg'
import Home from './pages/Home'
import Innovations from './pages/Innovation'
import Nexus from './pages/Nexus'
import Contact from './pages/Contact'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />
      case 'innovations':
        return <Innovations />
      case 'nexus':
        return <Nexus />
      case 'contact':
        return <Contact />
      default:
        return <Home setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <div className="app">
      <GridBg />
      <ParticleField />
      <FloatingNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  )
}

export default App