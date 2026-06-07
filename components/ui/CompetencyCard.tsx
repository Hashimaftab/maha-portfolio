"use client";

import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/animations/variants";
import type { Competency } from "@/lib/content/maha";
import { CompetencyIcon } from "@/components/ui/CompetencyIcons";

interface CompetencyCardProps {
  competency: Competency;
  index?: number;
}

export function CompetencyCard({ competency, index = 0 }: CompetencyCardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ ...defaultTransition, delay: index * 0.06 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-pink-200/80 bg-white/80 p-5 text-center shadow-sm transition-all duration-300 hover:border-pink-300 hover:bg-pink-50/80 hover:shadow-md"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-pink-200 to-lavender text-pink-400 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:from-pink-300 group-hover:to-rose-gold">
        <CompetencyIcon name={competency.icon} className="h-6 w-6" />
      </div>
      <span className="text-sm font-semibold leading-snug text-text">
        {competency.label}
      </span>
    </motion.div>
  );
}
