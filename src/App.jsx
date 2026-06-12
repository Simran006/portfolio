import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ResumePuller from "./components/ResumePuller";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Game from "./components/Game";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-ink text-paper font-body antialiased">
      <Navbar />
      <ResumePuller resumeHref="/resume.pdf" />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Game />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
