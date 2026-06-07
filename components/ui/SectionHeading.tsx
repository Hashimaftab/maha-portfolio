"use client";

import { motion } from "framer-motion";
import { SparkleDivider } from "@/components/decorative/SparkleDivider";
import { defaultTransition } from "@/lib/animations/variants";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  const words = title.split(" ");

  return (
    <div className="mb-10 text-center">
      <h1 className="font-display text-3xl md:text-5xl text-gradient mb-3">
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...defaultTransition, delay: i * 0.08 }}
            className="inline-block mr-3 last:mr-0"
          >
            {word}
          </motion.span>
        ))}
      </h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ ...defaultTransition, delay: 0.3 }}
          className="text-text-muted text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
      <SparkleDivider className="mx-auto mt-6 w-48 md:w-64" />
    </div>
  );
}
