import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import HighlightsAndOffscreen from "@/components/HighlightsAndOffscreen";
import Education from "@/components/Education";
import GitHubActivity from "@/components/GitHubActivity";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <div className="fixed inset-0 z-[-1] dot-matrix pointer-events-none" />
      <header>
        <Navbar />
      </header>
      <main id="main-content" className="relative overflow-x-hidden">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <HighlightsAndOffscreen />
        <Education />
        <GitHubActivity />
      </main>
      <Footer />
      <Chatbot />
      <CommandPalette />
    </>
  );
}
