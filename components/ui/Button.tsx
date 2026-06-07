"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 btn-glow cursor-pointer";
  const variants = {
    primary:
      "bg-pink-300 text-text hover:bg-pink-400 hover:shadow-lg hover:-translate-y-0.5",
    secondary:
      "border-2 border-pink-300 bg-white/60 text-text hover:bg-pink-100 hover:-translate-y-0.5",
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace("#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
      <a
        href={href}
        onClick={handleClick}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {children}
      </a>
    </motion.div>
  );
}
