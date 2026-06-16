import React from 'react'

// Komponen Portfolio - menampilkan proyek menggunakan metode STAR (Situation, Task, Action, Result)
const Portfolio = () => {
  const projects = [
    {
      title: "Nama Project",
      tech: ["tools yang digunakan"],
      situation: "uraian",
      task: "uraian",
      action: "uraian.",
      result: "uraian.",
      image: "dream.png"
    },
    {
      title: "Nama Project",
      tech: ["tools yang digunakan"],
      situation: "uraian",
      task: "uraian",
      action: "uraian.",
      result: "uraian.",
      image: "team.png"
    }
  ]

  return (
    <section id="portfolio" className="py-20 px-6 bg-gradient-to-br from-[#1e1b4b] to-[#0f172a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Proyek <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Unggulan</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Solusi dunia nyata yang dibangun dengan teknologi modern — metode pendekatan 
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-16">
          {projects.map((project, idx) => (
            <div key={idx} className="grid md:grid-cols-2 gap-6 bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:-translate-y-2 transition-all duration-300">
              {/* Project Image */}
              <img src={project.image} alt={project.title} className="w-full h-72 object-cover" />
              
              {/* Project Details with STAR Method */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span key={tech} className="bg-blue-500/20 text-blue-300 text-xs px-3 py-1 rounded-full">{tech}</span>
                  ))}
                </div>
                <div className="space-y-4 text-gray-300 text-sm">
                  <div>
                    <span className="font-semibold text-blue-400">📌 Situasi (Situation):</span> 
                    <p className="mt-1">{project.situation}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-blue-400">🎯 Tugas (Task):</span>
                    <p className="mt-1">{project.task}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-blue-400">⚙️ Tindakan (Action):</span>
                    <p className="mt-1">{project.action}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-blue-400">🏆 Hasil (Result):</span>
                    <p className="mt-1">{project.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio