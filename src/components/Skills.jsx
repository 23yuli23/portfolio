import React from 'react'

// Komponen Skills - menampilkan keahlian teknis dalam 3 kategori
const Skills = () => {
  const skillsData = {
    frontend: ['HTML5/CSS3', 'JavaScript (ES6)', 'React', 'TailwindCSS', 'Next.js', 'TypeScript'],
    backend: ['Node.js','PostgreSQL'],
    devops: ['Git/GitHub']
  }

  return (
    <section id="skills" className="py-20 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Keahlian <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Teknis</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Tools dan teknologi yang saya kuasai untuk membangun aplikasi full-stack yang tangguh
          </p>
        </div>

        {/* Skills Grid - 3 kolom untuk 3 kategori */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Front-End Card */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-blue-500/50 transition-all hover:-translate-y-2 duration-300">
            <div className="text-3xl text-blue-400 mb-4"><i className="fas fa-laptop-code"></i></div>
            <h3 className="text-xl font-bold mb-3 text-white">Front-End</h3>
            <div className="flex flex-wrap gap-2">
              {skillsData.frontend.map(skill => (
                <span key={skill} className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>

          {/* Back-End Card */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-blue-500/50 transition-all hover:-translate-y-2 duration-300">
            <div className="text-3xl text-blue-400 mb-4"><i className="fas fa-server"></i></div>
            <h3 className="text-xl font-bold mb-3 text-white">Back-End</h3>
            <div className="flex flex-wrap gap-2">
              {skillsData.backend.map(skill => (
                <span key={skill} className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>

          {/* DevOps & Tools Card */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-blue-500/50 transition-all hover:-translate-y-2 duration-300">
            <div className="text-3xl text-blue-400 mb-4"><i className="fas fa-cloud-upload-alt"></i></div>
            <h3 className="text-xl font-bold mb-3 text-white">DevOps & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {skillsData.devops.map(skill => (
                <span key={skill} className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills