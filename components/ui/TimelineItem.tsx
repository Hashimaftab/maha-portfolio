"use client";

import { motion } from "framer-motion";
import { fadeUp, defaultTransition } from "@/lib/animations/variants";
import type { Experience } from "@/lib/content/maha";

interface TimelineItemProps {
  item: Experience;
  index?: number;
}

export function TimelineItem({ item, index = 0 }: TimelineItemProps) {
  return (
    <motion.div
      data-timeline-item
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ ...defaultTransition, delay: index * 0.1 }}
      className="relative pl-8 pb-8 last:pb-0"
    >
      <div className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-pink-300 bg-pink-100 shadow-sm" />
      <div className="glass-card rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="text-xl font-bold text-text">{item.role}</h3>
            <p className="text-rose-gold font-semibold">
              {item.company} · {item.location}
            </p>
          </div>
          <span className="rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-text-muted">
            {item.period}
          </span>
        </div>
        <ul className="space-y-2">
          {item.highlights.map((highlight, i) => (
            <li key={i} className="flex gap-2 text-text-muted leading-relaxed">
              <span className="text-pink-400 mt-1.5 shrink-0">♡</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
