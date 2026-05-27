
import Navbar from "./components/Navbar";
import Hero from "./components/SectionHero";
import Services from "./components/SectionServices";
import Projects from "./components/SectionProjects";
import About from "./components/SectionAbout";
import Contact from "./components/SectionContact";
import Footer from "./components/SectionFooter";


export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        background: "#101828",
        minHeight: "100vh",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #101828; }
        ::selection { background: rgba(59,130,246,0.35); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #101828; }
        ::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.5); border-radius: 3px; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          from { opacity: 0.4; transform: translate(-50%,-50%) scale(1); }
          to { opacity: 0.9; transform: translate(-50%,-50%) scale(1.04); }
        }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25); }
        option { background: #101828; color: #fff; }
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) {
          .nav-mobile-btn { display: none !important; }
          .nav-mobile-menu { display: none !important; }
        }
      `}</style>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
