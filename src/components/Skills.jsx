import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { skills } from "../data/site";

const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons";
const logo = (name, type = "original") => `${base}/${name}/${name}-${type}.svg`;

const logos = {
  JavaScript: logo("javascript"),
  React: logo("react"),
  "Tailwind CSS": logo("tailwindcss"),
  "Node.js": logo("nodejs"),
  Express: logo("express"),
  MongoDB: logo("mongodb"),
  MySQL: logo("mysql"),
  Python: logo("python"),
  AWS: logo("amazonwebservices", "original-wordmark"),
  Nginx: logo("nginx"),
  Linux: logo("linux"),
  Postman: logo("postman"),
};

export default function Skills() {
  return (
    <motion.section id="skills" className="scroll-mt-24 rounded-3xl bg-cream px-5 py-12 sm:px-8"
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle label="My skills" title="Technical" accent="Skills" />
        <p className="mb-8 max-w-xs text-sm text-slate-600">
          The technologies and tools I use to build and deploy applications.
        </p>
      </div>

      <ul className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <motion.li key={skill} whileHover={{ y: -5 }}
            className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-semibold shadow-sm">
            {logos[skill] && <img src={logos[skill]} alt="" className="h-7 w-7" />}
            {skill}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}