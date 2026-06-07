"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, defaultTransition } from "@/lib/animations/variants";

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Card({ children, className = "", delay = 0 }: CardProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ ...defaultTransition, delay }}
      className={`glass-card rounded-3xl p-6 md:p-8 will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
