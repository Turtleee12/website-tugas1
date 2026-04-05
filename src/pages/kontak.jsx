import React from 'react';


// 1. CHILD COMPONENT: INFO KARTU (Props)
function InfoKontak({ icon, label, detail }) {
  return (
    <div className="flex items-center gap-4 p-5 bg-[#1e293b]/50 border border-zinc-800 rounded-2xl hover:border-[#00eeff]/50 transition-all duration-300 group">
      <div className="w-14 h-14 flex items-center justify-center bg-[#00eeff] text-[#0f172a] rounded-xl shadow-[0_0_15px_rgba(0,238,255,0.3)] group-hover:scale-110 transition-transform">
        <i className={`${icon} text-2xl`}></i>
      </div>
      <div>
        <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold mb-1">{label}</p>
        <p className="text-white font-semibold text-lg">{detail}</p>
      </div>
    </div>
  );
}


// 2. MAIN COMPONENT: KONTAK )
function Kontak() {
  const contactDetails = [
    { icon: 'ri-mail-line', label: 'Email Me', detail: 'adi@example.com' },
    { icon: 'ri-map-pin-line', label: 'Location', detail: 'Papua barat, Indonesia' },
    { icon: 'ri-phone-line', label: 'Call Me', detail: '+62 812 3456 7890' }
  ];

  return (
    <div className="Kontak mt-24 py-16 px-4 max-w-4xl mx-auto">
      {/* JUDUL */}
      <div className="text-center mb-16" data-aos="fade-up">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
          Contact <span className="text-[#00eeff]">Information</span>
        </h1>
        <div className="w-20 h-1 bg-[#00eeff] mx-auto rounded-full"></div>
      </div>

      {/* GRID INFORMASI KONTAK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="200">
        {contactDetails.map((info, index) => (
          <InfoKontak 
            key={index}
            icon={info.icon}
            label={info.label}
            detail={info.detail}
          />
        ))}
      </div>
    </div>
  );
}

export default Kontak;