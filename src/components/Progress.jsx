import { motion, useScroll } from "framer-motion";

export default function Progress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden style={{ scaleX: scrollYProgress }}
    className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-accent" />;
}
