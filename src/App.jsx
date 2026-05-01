import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Activities from './components/Activities';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Activities />
        <Certifications />
        <Contact />
      </main>
      <footer className="text-center py-6 border-t border-slate-800 text-slate-500 text-sm">
        <p>Built by Devavignesh K. &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
