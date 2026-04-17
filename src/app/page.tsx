import PixelBackground from "@/components/PixelBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Fixed animated background */}
      <PixelBackground />

      {/* Fixed navigation */}
      <Navbar />

      {/* Page content */}
      <div className="relative z-10">
        <Hero />

        {/* Section separator */}
        <div className="mc-divider mx-8 opacity-30" />

        <About />

        <div className="mc-divider mx-8 opacity-30" />

        <Projects />

        <div className="mc-divider mx-8 opacity-30" />

        <Experience />

        <div className="mc-divider mx-8 opacity-30" />

        <Skills />

        <div className="mc-divider mx-8 opacity-30" />

        <Contact />
      </div>
    </main>
  );
}
