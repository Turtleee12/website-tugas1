import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Tentang from "./pages/tentang";
import Proyek from "./pages/proyek";
import Kontak from "./pages/kontak";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="ml-auto">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tentang" element={<Tentang />} />
      <Route path="/proyek" element={<Proyek />} />
      <Route path="/kontak" element={<Kontak />} />
    </Routes>
    </div>
  );
}

export default App;