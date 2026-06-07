"use client";

import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/animations/variants";

interface SkillPillProps {
  label: string;
  index?: number;
}

export function SkillPill({ label, index = 0 }: SkillPillProps) {
  return (
    <motion.span
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ ...defaultTransition, delay: index * 0.05 }}
      className="skill-pill inline-block rounded-full border border-pink-200 bg-white/70 px-4 py-2 text-sm font-medium text-text shadow-sm transition-all duration-300 hover:border-pink-300 hover:bg-pink-100 hover:shadow-md"
    >
      {label}
    </motion.span>
  );
}
