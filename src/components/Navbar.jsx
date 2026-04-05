import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="flex space-between w-full mt-2 text-white rounded-2xl">
      <h1 className="font-bold text-3xl">Portofolio</h1>
      
      <div className="flex ml-auto gap-4 md:items-center ">
        <Link to="/">Home</Link>
        <Link to="/tentang">Tentang</Link>
        <Link to="/proyek">Proyek</Link>
        <Link to="/kontak">Kontak</Link>
      </div>
    </div>
  );
}

export default Navbar;