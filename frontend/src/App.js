import "@/App.css";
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

function App() {
  return (
    <div className="App bg-paper font-body text-forest">
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Bento />
        <Catalog />
        <Spotlight />
        <HowTo />
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}

export default App;
