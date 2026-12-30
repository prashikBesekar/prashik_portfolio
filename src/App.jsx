import Providers from "./components/Providers";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Progress from "./components/Progress";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";

export default function App() {
  return (
    <Providers>
      <Progress/>
      <Navbar />
      <main className="mx-auto max-w-6xl px-5">
        <Hero />
        <Skills />
        <Projects/>
        <Education/>
        <About />
        <Contact />
      </main>
    </Providers>
  );
}