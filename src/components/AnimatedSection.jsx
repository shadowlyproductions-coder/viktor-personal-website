import { motion } from "framer-motion";

export default function AnimatedSection({ id, className = "", children }) {
  return (
    <section id={id} className={`page-section ${className}`} tabIndex={-1}>
      <motion.div
        initial={{ opacity: 0.72, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.08 }}
      >
        {children}
      </motion.div>
    </section>
  );
}
