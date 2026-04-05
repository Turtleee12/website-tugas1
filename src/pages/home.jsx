import DataImage from "../data";
import { Link } from "react-router-dom";

// 1. KOMPONEN CHILD: HERO CONTENT
function HeroContent({ greeting, name, role, description, socialLinks }) {
  return (
    <div className="w-full md:w-1/2 order-2 md:order-1" data-aos="fade-right" data-aos-duration="1000">
      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
        {greeting}
      </h3>
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-2 tracking-tight">
        {name}
      </h1>
      <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
        And I'm a <span className="text-cyan-400 font-black">{role}</span>
      </h3>

      <p className="text-zinc-400 leading-relaxed mb-8 max-w-lg text-sm md:text-base">
        {description}
      </p>

      {/* Social Icons via Props */}
      <div className="flex gap-4 mb-10">
        {socialLinks.map((item, index) => (
          <a
            key={index}
            href={item.link}
            className="w-10 h-10 flex items-center 
            justify-center rounded-full border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400
             hover:text-zinc-900 transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.3)] 
             hover:shadow-[0_0_20px_rgba(6,182,212,0.6)]"
          >
            <i className={`${item.icon} text-xl`}></i>
          </a>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/proyek"
          className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-bold rounded-full
           hover:bg-cyan-400/10 transition-all transform hover:scale-105 active:scale-95 text-center
            min-w-[160px]"
        >
          Lihat Proyek
        </Link>
      </div>
    </div>
  );
}

// 2. KOMPONEN CHILD: HERO IMAGE
function HeroPicture({ imgSource }) {
  return (
    <div className="w-full md:w-1/2 flex justify-center md:justify-end order-1 md:order-2" data-aos="fade-left" data-aos-duration="1000">
      <div className="relative group">
        <div className="absolute inset-0 bg-cyan-400 blur-[60px] opacity-30 rounded-full"></div>
        <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] rounded-full p-1.5 bg-cyan-400 shadow-[0_0_40px_rgba(6,182,212,0.3)]">
          <div className="w-full h-full rounded-full bg-zinc-900 overflow-hidden border-4 border-zinc-900">
            <img
              src={imgSource}
              alt="Hero Profile"
              className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}


// 3. KOMPONEN UTAMA (PARENT)
function Home() {
  // Data dikelola di sini atau bisa di-import dari file data.js
  const profileData = {
    greeting: "Haii, It's Me",
    name: "Adi Syahputra",
    role: "Mahasiswa teknik komputer",
    description: "Hai Saya adi Web ini di buat dengan tujuan untuk melaksanakan tugas dan juga uts pemograman web lanjutan",
    socialLinks: [
      { icon: 'ri-facebook-fill', link: '#' },
      { icon: 'ri-twitter-fill', link: '#' },
      { icon: 'ri-instagram-line', link: '#' },
      { icon: 'ri-linkedin-fill', link: '#' }
    ]
  };

  return (
    <div className="Hero min-h-[80vh] flex flex-col md:flex-row items-center justify-between pt-20 pb-10 gap-10">
      {/* Mengirim data melalui props */}
      <HeroContent 
        greeting={profileData.greeting}
        name={profileData.name}
        role={profileData.role}
        description={profileData.description}
        socialLinks={profileData.socialLinks}
      />
      
      <HeroPicture imgSource={DataImage.HeroImage} />
    </div>
  );
}

export default Home;