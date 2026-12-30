import { useState } from "react";
import { site } from "../data/site";

const items = ["Home", "About", "Skills", "Projects", "Education", "Certificates", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <a href="#home" className="text-xl font-extrabold uppercase">
          {site.name.split(" ")[0]}<span className="text-accent">.</span>
        </a>

        <button className="lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>

        <div className={`${open ? "flex" : "hidden"} order-last w-full flex-col gap-4 text-sm font-medium lg:order-none lg:flex lg:w-auto lg:flex-row lg:gap-7`}>
          {items.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}
              onClick={() => { setActive(item); setOpen(false); }}
              className={`border-b-2 pb-1 ${active === item ? "border-accent" : "border-transparent"} hover:border-accent`}>
              {item}
            </a>
          ))}
        </div>

        <a href="/Prashik_Santosh_Besekar_Web_Developer-3 (1)" download
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5">
          ↓ Download CV
        </a>
      </nav>
    </header>
  );
}