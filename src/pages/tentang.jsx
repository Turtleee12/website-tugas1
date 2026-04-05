import DataImage, { listTools } from "../data";


// 1. CHILD COMPONENT: CARD SKILL
function SkillBadge({ nama }) {
  return (
    <div className="flex items-center gap-2 bg-zinc-800/50 border
     border-zinc-700 px-4 py-2 rounded-lg hover:border-cyan-400 transition-colors">
      <i className="ri-checkbox-circle-line text-cyan-400"></i>
      <span className="text-white text-sm font-medium">{nama}</span>
    </div>
  );
}


// 2. CHILD COMPONENT: CARD TOOL
function ToolCard({ gambar, nama, ket, dad }) {
  return (
    <div
      className="relative p-6 rounded-2xl bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 
      hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-400/10 
      transition-all duration-500 group hover:-translate-y-2"
      data-aos="fade-up"
      data-aos-delay={dad}
    >
      <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-zinc-800 
      group-hover:bg-cyan-400 transition-all duration-500 shadow-lg">
        <img src={gambar} alt={nama} className="w-8 h-8 object-contain" />
      </div>

      <div className="mt-5">
        <h4 className="font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">
          {nama}
        </h4>
        <p className="text-xs text-zinc-500 mt-2 leading-relaxed">{ket}</p>
      </div>
      <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-cyan-400/5 blur-3xl rounded-full group-hover:bg-cyan-400/10 transition-all"></div>
    </div>
  );
}


// 3. MAIN COMPONENT: TENTANG 
function Tentang() {
  // Data Skill yang dipelajari
  const mySkills = [
    "Problem Solving", "Machine Learning", 
    "Web Development", "UI/UX Design", "Database Management"
  ];

  return (
    <div className="Tentang mt-32 py-10 px-4 max-w-6xl mx-auto">
      
      {/* SECTION: PROFILE */}
      <div
        className="max-w-4xl mx-auto p-6 md:p-10 bg-[#0a0c10] border border-zinc-800 rounded-3xl shadow-2xl mb-24"
        data-aos="fade-up"
      >
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="bg-white p-4 rounded-2xl shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src={DataImage.HeroImage}
                alt="Profile"
                className="w-48 h-48 md:w-56 md:h-56 object-contain"
              />
            </div>
          </div>

          <div className="w-full md:w-2/3 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
              Tentang <span className="text-cyan-400">Saya</span>
            </h1>
            <p className="text-cyan-400 font-medium italic text-lg mb-4">
              Hi, Nama Saya Adi Syahputra !!
            </p>
            <div className="space-y-4 text-zinc-400 leading-relaxed text-sm md:text-base">
              <p>Saya adalah mahasiswa Universitas Papua yang sedang fokus mendalami dunia teknologi dan pengembangan web.</p>
              <p>Membangun solusi digital melalui kode adalah cara saya mengekspresikan kreativitas dan logika.</p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION: SKILLS */}
      <div className="mb-24" data-aos="fade-up">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-2">Bidang Keahlian</h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mySkills.map((skill, index) => (
            <SkillBadge key={index} nama={skill} />
          ))}
        </div>
      </div>

      {/* = SECTION: TOOLS  */}
      <div className="">
        <div className="text-center md:text-left" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white">
            Tools yang <span className="text-cyan-400">Dipakai</span>
          </h2>
          <p className="max-w-md opacity-60 text-zinc-400 text-sm md:text-base">
            Alat yang menunjang produktivitas dalam proses koding dan desain sehari-hari.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {listTools.map((tool) => (
            <ToolCard 
              key={tool.id} 
              gambar={tool.gambar} 
              nama={tool.nama} 
              ket={tool.ket} 
              dad={tool.dad} 
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default Tentang;