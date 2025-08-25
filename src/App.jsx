import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import StylesPage from './components/StylesPage'
import ColorsPage from './components/ColorsPage'
import TrendsPage from './components/TrendsPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/estilos" element={<StylesPage />} />
            <Route path="/cores" element={<ColorsPage />} />
            <Route path="/tendencias" element={<TrendsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

