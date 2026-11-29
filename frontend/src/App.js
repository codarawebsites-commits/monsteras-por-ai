import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { InstaGallery } from "./components/InstaGallery";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import { SmoothScroll } from "./components/SmoothScroll";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Bento } from "./components/Bento";
import { Catalog } from "./components/Catalog";
import { Spotlight } from "./components/Spotlight";
import { PlantAssistant } from "./components/PlantAssistant";
import { HowTo } from "./components/HowTo";
import { Footer } from "./components/Footer";
import { FloatingWA } from "./components/FloatingWA";

function Landing() {
  return (
    <div className="App relative bg-paper font-body text-forest">
      <div aria-hidden="true" className="page-leaf-bg" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/bg-gloriosum.jpg)` }} />
      <div className="relative z-[1]">
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Bento />
        <Catalog />
        <Spotlight />
        <PlantAssistant />
        <HowTo />
        <InstaGallery />
      </main>
      <Footer />
      <FloatingWA />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      <Toaster position="top-center" />
    </BrowserRouter>
  );
}

export default App;
