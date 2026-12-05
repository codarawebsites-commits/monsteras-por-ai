import { lazy, Suspense, useEffect } from "react";
import { applyStoreSettings } from "./lib/settings";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import { SmoothScroll } from "./components/SmoothScroll";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Bento } from "./components/Bento";
import { Catalog } from "./components/Catalog";
import { Spotlight } from "./components/Spotlight";
import { HowTo } from "./components/HowTo";
import { Footer } from "./components/Footer";
import { FloatingWA } from "./components/FloatingWA";
import { CartProvider } from "./components/CartContext";
import { CartDrawer } from "./components/CartDrawer";
const InstaGallery = lazy(() => import("./components/InstaGallery").then((m) => ({ default: m.InstaGallery })));
const PlantAssistant = lazy(() => import("./components/PlantAssistant").then((m) => ({ default: m.PlantAssistant })));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

function Landing() {
  return (
    <div className="App relative bg-paper font-body text-forest">
      <div aria-hidden="true" className="page-leaf-bg" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/plants/philodendron-melanochrysum.webp)` }} />
      <div className="relative z-[1]">
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Bento />
        <Catalog />
        <Spotlight />
        <Suspense fallback={null}><PlantAssistant /></Suspense>
        <HowTo />
        <Suspense fallback={null}><InstaGallery /></Suspense>
      </main>
      <Footer />
      <FloatingWA />
      </div>
    </div>
  );
}

function App() {
  // Aplica as configurações salvas no painel do dono (WhatsApps e frete).
  // Sem nada salvo, os padrões continuam valendo — a loja não muda.
  useEffect(() => {
    applyStoreSettings();
  }, []);

  return (
    <BrowserRouter>
      <CartProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </Suspense>
        <CartDrawer />
      </CartProvider>
      <Toaster position="top-center" />
    </BrowserRouter>
  );
}

export default App;
