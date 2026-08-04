import { ReactNode } from "react";
import { motion } from "motion/react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function FadeIn({
  children,
  delay = 0,
  className = "",
}: FadeInProps) {
  return (
    <motion.div
      // Initial state before the animation starts
      initial={{ opacity: 0, y: 20 }}

      // Animate when the component enters the viewport
      whileInView={{ opacity: 1, y: 0 }}

      // Animate only once while scrolling
      viewport={{ once: true, margin: "-50px" }}

      // Animation timing
      transition={{
        duration: 0.6,
        delay,
        ease: "easeOut",
      }}

      className={className}
    >
      {children}
    </motion.div>
  );
}