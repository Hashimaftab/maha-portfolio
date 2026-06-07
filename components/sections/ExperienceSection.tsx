"use client";

import { useRef } from "react";
import { profile } from "@/lib/content/maha";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { useTimelineDraw } from "@/lib/animations/scroll";

export function ExperienceSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  useTimelineDraw(lineRef, itemsRef);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 py-20 md:px-6 scroll-mt-20"
    >
      <SectionHeading
        title="Experience"
        subtitle="My journey in quality assurance and software testing"
      />

      <div ref={itemsRef} className="relative max-w-3xl mx-auto">
        <div
          ref={lineRef}
          className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-pink-300 via-rose-gold to-lavender"
        />
        {profile.experience.map((item, i) => (
          <TimelineItem key={item.company} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
