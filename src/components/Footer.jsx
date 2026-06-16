import React from 'react'

// Komponen Footer - bagian bawah halaman dengan copyright dan social links
const Footer = () => {
  return (
    <footer className="py-8 text-center border-t border-white/10">
      <p className="text-gray-400 text-sm">
        © 2026 Yuli Agus Setiyawan — Full-Stack Web Developer
      </p>
      <div className="flex justify-center gap-6 mt-4">
        <a href="#" className="text-gray-400 hover:text-blue-400 text-xl transition">
          <i className="fab fa-github"></i>
        </a>
        <a href="#" className="text-gray-400 hover:text-blue-400 text-xl transition">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="#" className="text-gray-400 hover:text-blue-400 text-xl transition">
          <i className="fab fa-twitter"></i>
        </a>
        <a href="#" className="text-gray-400 hover:text-blue-400 text-xl transition">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
    </footer>
  )
}

export default Footer