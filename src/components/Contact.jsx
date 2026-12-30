import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { site, socials } from "../data/site";

const button = "inline-flex items-center gap-2 rounded-lg border border-accent px-5 py-3 font-semibold transition hover:-translate-y-0.5";

export default function Contact() {
  return (
    <>
      <motion.section id="contact"
        className="flex scroll-mt-24 flex-wrap items-center justify-between gap-6 rounded-3xl bg-cream p-8"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <div>
          <h2 className="text-3xl font-extrabold">
            Let’s Work <span className="text-accent">Together</span>
          </h2>
          <p className="mt-2 max-w-md text-slate-600">
            I’m actively looking for software development opportunities. Feel free to reach out.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className={`${button} bg-accent`}>
            <Mail size={18} />Send Email
          </a>
          <a href={socials.LinkedIn} target="_blank" rel="noreferrer" className={`${button} bg-white`}>
            Connect on LinkedIn
          </a>
        </div>
      </motion.section>

      <footer className="py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}