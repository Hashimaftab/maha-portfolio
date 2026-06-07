"use client";

import { profile } from "@/lib/content/maha";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { SkillPill } from "@/components/ui/SkillPill";

const skillCategories = [
  { key: "testing" as const, title: "Testing", emoji: "🎀" },
  { key: "methodologies" as const, title: "Methodologies", emoji: "✨" },
  { key: "tools" as const, title: "Tools", emoji: "🧸" },
  { key: "technologies" as const, title: "Technologies", emoji: "💕" },
  { key: "processes" as const, title: "Processes & Frameworks", emoji: "🌸" },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 py-20 md:px-6 scroll-mt-20 bg-pink-100/30"
    >
      <SectionHeading
        title="Skills"
        subtitle="Technical expertise across testing, tools, and agile processes"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((cat, cardIndex) => (
          <Card key={cat.key} className="skill-card" delay={cardIndex * 0.08}>
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-text">
              <span>{cat.emoji}</span>
              {cat.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {profile.skills[cat.key].map((skill, i) => (
                <SkillPill key={skill} label={skill} index={i} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
