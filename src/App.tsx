import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import HeritageSites from "./pages/HeritageSites";
import { HeroSection } from "./components/HeroSection";
import { HeritageShowcase } from "./components/HeritageShowcase";
import { CulturalElements } from "./components/CulturalElements";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <HeroSection />
              <HeritageShowcase />
              <CulturalElements />
              <Footer />
            </div>
          }
        />
        <Route path="/heritage-sites" element={<HeritageSites />} />
      </Routes>
    </Router>
  );
}