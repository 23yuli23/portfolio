import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Komponen utama yang menggabungkan semua section website
function App() {
  // Effect untuk mengatur title dan meta tags saat komonen mount
  useEffect(() => {
    document.title = "Yuli Agus Setiyawan | Full-Stack Developer"
  }, [])

  return (
    <div className="bg-[#0a0a0a] text-gray-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App