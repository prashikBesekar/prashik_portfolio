import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { projects } from "../data/site";

const button = "rounded-lg border px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-14">
      <SectionTitle label="My projects" title="Featured" accent="Projects" />

      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article key={p.title}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.15 }}
            className="flex flex-col gap-4 rounded-2xl border border-amber-100 p-4 shadow-sm transition-shadow hover:shadow-xl sm:flex-row">
            <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy"
              className="h-48 w-full rounded-xl object-cover sm:h-auto sm:w-44" />

            <div className="flex-1">
              <h3 className="text-lg font-bold">{p.title}</h3>
              <span className="mt-1 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium">{p.badge}</span>
              <p className="mt-2 text-sm text-slate-600">{p.text}</p>

              <ul className="mt-2 list-disc pl-5 text-sm text-slate-600 marker:text-accent">
                {p.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <p className="mt-2 text-xs text-slate-500">{p.tags.join(" · ")}</p>

              <div className="mt-4 flex gap-3">
                {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className={`${button} border-accent bg-accent`}>Live Demo ↗</a>}
                <a href={p.link} target="_blank" rel="noreferrer" className={`${button} border-slate-200`}>View Code</a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}