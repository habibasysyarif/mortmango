import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Anggota from "./pages/Anggota";
import Profil from "./pages/Profil";
import Produk from "./pages/Produk";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anggota" element={<Anggota />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/produk" element={<Produk />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
