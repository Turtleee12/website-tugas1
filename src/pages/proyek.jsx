import { listProyek } from "../data";


// 1. KOMPONEN CHILD (Penerima Props)
function CardProyek({ gambar, nama, desk, tools, dad }) {
  return (
    <div 
      className="group bg-[#1e293b]/40 border border-zinc-800 p-5 
      rounded-2xl transition-all duration-500 hover:border-[#00eeff]/50 
      hover:shadow-[0_0_30px_rgba(0,238,255,0.1)] hover:-translate-y-2"
      data-aos="fade-up"
      data-aos-delay={dad}
    >
      {/* CONTAINER GAMBAR */}
      <div className="relative overflow-hidden rounded-xl mb-5 aspect-video
       bg-zinc-900">
        <img 
          src={gambar} 
          alt={nama} 
          className="w-full h-full object-cover transition-transform 
          duration-700 group-hover:scale-110" 
        />
        {/* Overlay saat Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] 
        to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
      </div>

      {/* TEXT CONTENT */}
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-white group-hover:text-[#00eeff]
         transition-colors duration-300">
          {nama}
        </h2>
        <p className="text-zinc-400 text-sm mt-3 leading-relaxed line-clamp-2">
          {desk}
        </p>
      </div>

      {/* TECH STACK (TOOLS) */}
      <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-6">
        {tools && tools.map((tool, index) => (
          <span 
            key={index} 
            className="text-[10px] font-semibold uppercase tracking-wider
             bg-zinc-800 text-cyan-400 px-3 py-1 rounded-full border border-zinc-700
              group-hover:border-cyan-400/30 transition-colors"
          >
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}


// 2. KOMPONEN UTAMA (Parent)
function Proyek() {
  return (
    <div className="Proyek mt-20 py-16 px-6 md:px-10 max-w-7xl mx-auto">
      {/* HEADER SECTION */}
      <div className="text-center mb-16" data-aos="fade-up">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
          Proyek <span className="text-[#00eeff]">Me!</span>
        </h1>
        <div className="w-24 h-1.5 bg-[#00eeff] mx-auto rounded-full shadow-[0_0_15px_#00eeff]"></div>
      </div>

      {/* GRID LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {listProyek.map((item) => (
          <CardProyek 
            key={item.id}
            gambar={item.gambar}
            nama={item.nama}
            desk={item.desk}
            tools={item.tools}
            dad={item.dad}
          />
        ))}
      </div>
    </div>
  );
}

export default Proyek;