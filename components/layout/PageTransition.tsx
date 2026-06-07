"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { pageTransition, defaultTransition } from "@/lib/animations/variants";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.main
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
      transition={defaultTransition}
      className="page-wrapper relative z-10"
    >
      {children}
    </motion.main>
  );
}
