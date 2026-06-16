import React, { useState, useEffect } from 'react'

// Komponen Hero - bagian pertama yang dilihat pengunjung
const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  
  // Daftar role/job title yang akan ditampilkan dengan animasi ketik
  const roles = ['Full-Stack Web Developer', 'Problem Solver']

  // Efek animasi mengetik otomatis
  useEffect(() => {
    if (charIndex < roles[roleIndex].length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + roles[roleIndex][charIndex])
        setCharIndex(charIndex + 1)
      }, 100)
      return () => clearTimeout(timer)
    } else {
      // Delay sebelum menghapus dan pindah ke role berikutnya
      const timer = setTimeout(() => {
        setDisplayText('')
        setCharIndex(0)   
        setRoleIndex((roleIndex + 1) % roles.length)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [charIndex, roleIndex])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Text Content */}
        <div className="text-center md:text-left">
          <div className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold mb-6 border border-blue-500/20">
            <i className="fas fa-code mr-2"></i> Selamat Datang di Portofolio Saya
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
            Yuli <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">Agus</span> <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Setiyawan</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-3">{displayText}<span className="animate-pulse">|</span></p>
          <p className="text-gray-400 text-lg max-w-lg mx-auto md:mx-0 mb-8">
            Membangun sistem web yang scalable, maintainable, dan high-performance. Deep expertise di JavaScript modern: React, Next.js, Node.js, dan TypeScript.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a href="#portfolio" className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl">
              <i className="fas fa-eye mr-2"></i> Lihat Portofolio
            </a>
            <a href="#contact" className="px-8 py-3 border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 font-semibold rounded-full transition duration-300">
              <i className="fas fa-paper-plane mr-2"></i> Hubungi Saya
            </a>
          </div>
        </div>

        {/* Right Side - Profile Photo */}
        <div className="flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Efek glow animasi */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse opacity-20"></div>
            <img 
              src="logo.png" 
              alt="Yuli Agus Setiyawan - Full Stack Developer"
              className="w-full h-full rounded-full object-cover border-4 border-blue-500/30 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero