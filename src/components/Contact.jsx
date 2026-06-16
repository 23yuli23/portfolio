import React, { useState } from 'react'

// Komponen Contact - form untuk menghubungi dan menampilkan social media
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  // Handle perubahan input form
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Handle submit form (simulasi pengiriman)
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form Kontak Terkirim:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-6 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Mari <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Terhubung</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4">Ada proyek dalam pikiran? Saya senang mendengar dari Anda</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left Side - Contact Info & Social Links */}
          <div className="space-y-4">
            {/* Email Card */}
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <i className="fas fa-envelope text-blue-400 text-2xl"></i>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <a href="mailto:yuliagussetiyawan16@gmail.com" className="text-white hover:text-blue-400">yuliagussetiyawan16@gmail.com</a>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <i className="fab fa-github text-blue-400 text-2xl"></i>
              <div>
                <p className="text-sm text-gray-400">GitHub</p>
                <a href="https://github.com/23yuli23" className="text-white hover:text-blue-400" target="_blank" rel="noopener noreferrer">github.com/23yuli23
                </a>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <i className="fab fa-linkedin text-blue-400 text-2xl"></i>
              <div>
                <p className="text-sm text-gray-400">LinkedIn</p>
                <a href="https://www.linkedin.com/in/yuli-setiyawan-37a9a5214/" className="text-white hover:text-blue-400">linkedin.com/in/yuli-setiyawan</a>
              </div>
            </div>

            {/* Availability Notice */}
            <div className="bg-blue-500/10 p-4 rounded-xl border border-blue-500/20">
              <p className="text-gray-300">
                <i className="fas fa-clock mr-2 text-blue-400"></i> 
                Tersedia untuk pekerjaan freelance & full-time. Respon dalam 24 jam.
              </p>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            {/* Success Message */}
            {submitted && (
              <div className="mb-4 p-3 bg-green-500/20 text-green-400 rounded-lg text-center">
                <i className="fas fa-check-circle mr-2"></i> Pesan terkirim! Saya akan segera membalas.
              </div>
            )}

            {/* Contact Form */}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-300 mb-2">Nama</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                  placeholder="email@example.com"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-300 mb-2">Pesan</label>
                <textarea 
                  rows="5" 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required 
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-blue-500 text-white"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all"
              >
                <i className="fas fa-paper-plane mr-2"></i> Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact