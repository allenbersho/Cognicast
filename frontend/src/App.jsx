import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import GenerateForm from './components/GenerateForm'
import HistoryPanel from './components/HistoryPanel'
import './App.css'

function App() {
  const [historyRefresh, setHistoryRefresh] = useState(0)

  const handleVideoGenerated = () => {
    setHistoryRefresh(r => r + 1)
  }

  return (
    <div className="app-layout">
      <Navbar />
      <main className="app-main">
        <HeroSection />
        <section id="generate-section" className="generate-section">
          <GenerateForm onVideoGenerated={handleVideoGenerated} />
        </section>
        <section className="history-section">
          <HistoryPanel key={historyRefresh} />
        </section>
      </main>
      <footer className="app-footer">
        <span>CogniCast © 2025 — Powered by AI</span>
      </footer>
    </div>
  )
}

export default App
