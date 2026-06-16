import React from 'react'

// Komponen Testimonials - menampilkan feedback dari klien/colleagues
const Testimonials = () => {
  const testimonials = [
    { 
      name: "Farid, Founder", 
      company: "FRDCorp", 
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley.", 
      photo: "testimonial.png" 
    },
    { 
      name: "Stevi, Project Manager", 
      company: "StartupTev", 
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley.", 
      photo: "testimonial2.png" 
    },
    { 
      name: "valis, Creative Director", 
      company: "Creative Agency Alpha", 
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley.", 
      photo: "testimonial3.png" 
    }
  ]

  return (
    <section id="testimonials" className="py-20 px-6 bg-gradient-to-br from-[#1e1b4b] to-[#0f172a]">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Testimoni <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Klien</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4">Apa kata klien dan rekan kerja tentang bekerja dengan saya</p>
        </div>

        {/* Testimonials Grid - 3 kolom */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white/5 rounded-2xl p-6 border border-white/10 text-center hover:-translate-y-2 transition-all duration-300">
              {/* Client Photo */}
              <img 
                src={t.photo} 
                alt={t.name} 
                className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-blue-500 mb-4" 
              />
              {/* Testimonial Text */}
              <p className="text-gray-300 italic mb-4">"{t.text}"</p>
              {/* Client Name & Company */}
              <h4 className="font-bold text-white">{t.name}</h4>
              <p className="text-sm text-blue-400">{t.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials