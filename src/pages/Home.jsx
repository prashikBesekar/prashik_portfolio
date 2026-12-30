import Hero from "../components/Hero";
import Reveal from "../components/Reveal";
import Skills from "../components/Skills";
import Timeline from "../components/Timeline";
import Projects from "../components/Projects";
import Links from "../components/Links";
import Contact from "../components/Contact";
import { services, testimonials } from "../data";

const card = "rounded-xl border bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg";

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal id="about">
        <h2 className="text-2xl font-semibold">About me</h2>
        <p className="mt-3">B.Tech in Computer Science (2025). Freelance web developer on contract, Dec 2025 to Jun 2026, building a MERN application.</p>
      </Reveal>
      <Skills />
      <Timeline />
      <Reveal id="services">
        <h2 className="text-2xl font-semibold">What I can do</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className={card}><h3 className="font-semibold">{s.title}</h3><p className="mt-2 text-slate-600">{s.text}</p></div>
          ))}
        </div>
      </Reveal>
      <Projects />
      <Reveal><Links /></Reveal>
      {testimonials.length > 0 && (
        <Reveal id="testimonials">
          <h2 className="text-2xl font-semibold">Testimonials</h2>
          {testimonials.map((t) => (
            <blockquote key={t.name} className={`${card} mt-4`}>{t.quote}<footer className="mt-2 text-slate-500">{t.name}</footer></blockquote>
          ))}
        </Reveal>
      )}
      <Reveal id="contact"><Contact /></Reveal>
    </>
  );
}