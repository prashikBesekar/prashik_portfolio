import { motion } from "framer-motion";
import { site, socials } from "../data/site";

const float = "absolute rounded-2xl border border-amber-100 bg-white px-4 py-3 text-sm font-medium shadow-lg";
const button = "rounded-lg border border-accent px-5 py-3 font-semibold transition hover:-translate-y-0.5";

export default function Hero() {
  const firstName = site.name.split(" ")[0];

  return (
    <section id="home" className="grid scroll-mt-24 items-center gap-10 py-12 md:grid-cols-2">
      {/* Left: introduction */}
      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
        <p className="inline-flex items-center gap-2 rounded-full border border-amber-100 px-4 py-1 text-sm">
          <span className="h-2 w-2 rounded-full bg-green-500" />Available for opportunities
        </p>
        <h1 className="mt-5 text-5xl font-extrabold sm:text-6xl">
          Hi, I’m <span className="text-accent">{firstName}</span>
        </h1>
        <p className="mt-3 text-lg font-bold">{site.role}</p>
        <p className="mt-3 max-w-md text-slate-600">{site.pitch}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#projects" className={`${button} bg-accent`}>View My Projects →</a>
          <a href="#contact" className={button}>Contact Me</a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 text-sm">
          {Object.entries(socials).map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer"
              className="rounded-lg border border-slate-100 px-3 py-2 shadow-sm hover:bg-cream">
              {name}
            </a>
          ))}
        </div>
      </motion.div>

      {/* Right: photo and floating cards */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
        className="relative mx-auto aspect-square w-full max-w-sm">
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-100 to-amber-300" />
        <img src={site.photo} alt={site.name}
          className="absolute left-8 top-8 h-[calc(100%-4rem)] w-[calc(100%-4rem)] rounded-full object-cover" />

        <motion.p animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4 }}
          className={`${float} left-0 top-10`}>
          {"</>"}<br />Turning ideas into<br />real applications
        </motion.p>
        <motion.p animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 5 }}
          className={`${float} bottom-6 right-0`}>
          Build<br />Learn<br />Improve<br />Repeat
        </motion.p>
      </motion.div>
    </section>
  );
}