"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { profile } from "@/lib/content/maha";
import { Button } from "@/components/ui/Button";
import { TeddyBear } from "@/components/decorative/TeddyBear";
import { SparkleDivider } from "@/components/decorative/SparkleDivider";
import { useParallax } from "@/lib/animations/scroll";
import { fadeUp, staggerContainer, defaultTransition } from "@/lib/animations/variants";

export function HeroSection() {
  const teddyLeftRef = useRef<HTMLDivElement>(null);
  const teddyRightRef = useRef<HTMLDivElement>(null);
  const heroTeddyRef = useRef<HTMLDivElement>(null);
  useParallax(teddyLeftRef, 0.15);
  useParallax(teddyRightRef, -0.1);

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 py-24 md:px-6 scroll-mt-20"
    >
      <div
        ref={teddyLeftRef}
        className="absolute left-4 top-20 opacity-60 motion-reduce:opacity-40 md:left-12"
      >
        <TeddyBear size={80} className="animate-float-slow motion-reduce:animate-none" />
      </div>
      <div
        ref={teddyRightRef}
        className="absolute right-4 bottom-32 opacity-50 motion-reduce:opacity-30 md:right-16"
      >
        <TeddyBear size={64} className="animate-float motion-reduce:animate-none" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center"
      >
        <motion.p
          variants={fadeUp}
          transition={defaultTransition}
          className="mb-4 text-sm font-semibold uppercase tracking-widest text-rose-gold"
        >
          Welcome to my portfolio ♡
        </motion.p>

        <motion.h1
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl text-gradient mb-4"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.2 }}
          className="text-xl md:text-2xl font-semibold text-text mb-6"
        >
          {profile.title}
        </motion.p>

        <SparkleDivider className="mx-auto mb-8 w-48 md:w-72" />

        <motion.div
          ref={heroTeddyRef}
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.25 }}
          className="mb-8 flex justify-center"
        >
          <TeddyBear size={140} className="animate-float motion-reduce:animate-none drop-shadow-lg" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.3 }}
          className="mx-auto mb-10 max-w-2xl text-lg text-text-muted leading-relaxed"
        >
          {profile.summary.slice(0, 160)}...
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button href="#about">About Me ♡</Button>
          <Button href="#contact" variant="secondary">
            Get in Touch
          </Button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ ...defaultTransition, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-text-muted"
        >
          <span>{profile.phone}</span>
          <span className="text-pink-300">♡</span>
          <span>{profile.email}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
