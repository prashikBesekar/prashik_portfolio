import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { timeline, certificates } from "../data/site";

const card = "mb-4 flex gap-4 rounded-2xl border border-amber-100 p-4 shadow-sm";
const iconBox = "h-fit rounded-xl bg-cream p-3 text-amber-500";

export default function Education() {
  return (
    <motion.div className="grid gap-10 py-14 md:grid-cols-2"
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.6 }}>
      {/* Left: education and experience */}
      <section id="education" className="scroll-mt-24">
        <SectionTitle label="Education" title="My" accent="Journey" />
        {timeline.map((item) => (
          <div key={item.what} className={card}>
            <span className={iconBox}><GraduationCap size={20} /></span>
            <div>
              <h3 className="text-sm font-bold">{item.what}</h3>
              <p className="text-sm text-slate-600">{item.where}</p>
              <p className="text-xs text-slate-500">{item.when}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Right: certificates */}
      <section id="certificates" className="scroll-mt-24">
        <SectionTitle label="Certifications" title="My" accent="Certificates" />
        {certificates.map((name) => (
          <div key={name} className={card}>
            <span className={iconBox}><Award size={20} /></span>
            <p className="self-center text-sm font-medium">{name}</p>
          </div>
        ))}
      </section>
    </motion.div>
  );
}