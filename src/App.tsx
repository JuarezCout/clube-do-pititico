import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import SongPage from "./pages/SongPage";
import AprenderPage from "./pages/AprenderPage";
import PaisPage from "./pages/PaisPage";
import ProfessoresPage from "./pages/ProfessoresPage";
import ParceriasPage from "./pages/ParceriasPage";
import PropostaPage from "./pages/PropostaPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/musica/:id" element={<SongPage />} />
            <Route path="/aprender" element={<AprenderPage />} />
            <Route path="/para-pais" element={<PaisPage />} />
            <Route path="/para-professores" element={<ProfessoresPage />} />
            <Route path="/parcerias" element={<ParceriasPage />} />
            <Route path="/proposta" element={<PropostaPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
