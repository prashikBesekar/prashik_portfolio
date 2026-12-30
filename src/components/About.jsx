import { motion } from "framer-motion";
import { User, Mail, MapPin, Phone, GraduationCap, BarChart3 } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { site } from "../data/site";

const info = [
  [User, "Name", site.name],
  [Mail, "Email", site.email],
  [MapPin, "Location", site.location],
  [Phone, "Phone", site.phone],
  [GraduationCap, "Education", "B.Tech CSE, 2025"],
  [BarChart3, "CGPA", site.cgpa],
];

export default function About() {
  return (
    <motion.section id="about" className="scroll-mt-24 py-14"
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.6 }}>
      <div className="grid items-center gap-10 md:grid-cols-2">
        {/* Left: story */}
        <div>
          <SectionTitle label="About me" title="Get to know" accent="me" />
          <p className="leading-relaxed text-slate-600">{site.bio}</p>
          <a href="#projects" className="mt-6 inline-block rounded-lg bg-accent px-5 py-3 font-semibold transition hover:-translate-y-0.5">
            See My Work →
          </a>
        </div>

        {/* Right: info cards */}
        <div className="grid gap-5 rounded-2xl border border-amber-100 p-6 shadow-sm sm:grid-cols-2">
          {info.map(([Icon, label, value]) => (
            <div key={label} className="flex gap-3">
              <span className="h-fit rounded-xl bg-cream p-3 text-amber-500">
                <Icon size={20} />
              </span>
              <div className="min-w-0 text-sm">
                <p className="font-bold">{label}</p>
                <p className="break-words text-slate-600">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}