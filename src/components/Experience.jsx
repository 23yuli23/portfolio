import React from 'react'

// Komponen Experience - menampilkan riwayat pekerjaan dan pengalaman
const Experience = () => {
  const experiences = [
    { 
      title: "Production Operator di PT. KAYABA INDONESIA", 
      company: "manufacturing", 
      period: "2016 - 2017", 
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley." 
    },
    { 
      title: "front end developer Neira Space", 
      company: "Neira Digital Creative", 
      period: "2020 - 2021", 
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley." 
    },
    { 
      title: "Senior Production Operator di PT. SZII", 
      company: "Palm Oil", 
      period: "2023 - 2026", 
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley." 
    }
  ]

  return (
    <section id="experience" className="py-20 px-6 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Perjalanan <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Profesional</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Timeline Style Experience */}
        <div className="relative border-l-2 border-blue-500/30 ml-6 space-y-10">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative ml-6">
              {/* Timeline Dot */}
              <div className="absolute -left-10 top-2 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
              
              {/* Experience Card */}
              <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-blue-500/30 transition-all">
                <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                <p className="text-blue-400 font-medium">{exp.company} | {exp.period}</p>
                <p className="text-gray-400 mt-2">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience