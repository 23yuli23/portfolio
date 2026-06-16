import React from 'react'

// Komponen About - menjelaskan latar belakang, keahlian, dan nilai kerja
const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-br from-[#1e1b4b] to-[#0f172a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Tentang <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Saya</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Bio & Values */}
          <div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Perjalanan lintas industri saya membentuk perspektif unik dalam memecahkan masalah—menggabungkan logika teknis, kedisiplinan dunia pendidikan, dan efisiensi dari lingkungan manufaktur.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Kembali menggeluti passion di dunia web development, saya fokus membangun solusi web yang skalabel, berkinerja tinggi, dan benar-benar relevan dengan kebutuhan bisnis nyata. Spesialisasi dalam ekosistem JavaScript modern memungkinkan saya menciptakan aplikasi yang tidak hanya cepat, tetapi juga mudah dikembangkan dan dirawat. Saya percaya bahwa kode yang baik lahir dari pemahaman mendalam tentang pengguna—baik itu siswa, rekan kerja di lini produksi, maupun klien bisnis.
            </p>
            
            {/* Core Skills & Key Values Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <i className="fas fa-code text-blue-400 text-2xl mb-2"></i>
                <h3 className="font-bold text-white">Keahlian Utama</h3>
                <p className="text-sm text-gray-400">React, Node.js, TypeScript, Tailwind</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                <i className="fas fa-heart text-blue-400 text-2xl mb-2"></i>
                <h3 className="font-bold text-white">Nilai Kerja</h3>
                <p className="text-sm text-gray-400">Tepat Waktu, Detail, Komunikasi Jelas</p>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Bio Card */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <i className="fas fa-user-astronaut text-blue-400"></i> Bio Singkat
            </h3>
            <div className="space-y-3 text-gray-300">
              <p><i className="fas fa-graduation-cap text-blue-400 w-6"></i> S.Kom dalam Teknik Informatika - UDB</p>
              <p><i className="fas fa-briefcase text-blue-400 w-6"></i> Junior Front-End Developer di Neira Space (2021)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About