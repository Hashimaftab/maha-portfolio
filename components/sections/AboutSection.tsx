"use client";

import { profile } from "@/lib/content/maha";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { CompetencyCard } from "@/components/ui/CompetencyCard";
import { SparkleDivider } from "@/components/decorative/SparkleDivider";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 py-20 md:px-6 scroll-mt-20 bg-pink-100/30"
    >
      <SectionHeading
        title="About Me"
        subtitle="Passionate about quality, detail, and delightful user experiences"
      />

      <Card className="about-card mb-12">
        <h2 className="mb-4 text-xl font-bold text-text">Professional Summary</h2>
        <p className="text-text-muted leading-relaxed text-lg">{profile.summary}</p>
      </Card>

      <Card className="about-card" delay={0.1}>
        <div className="mb-8 text-center">
          <h2 className="text-xl font-bold text-text mb-2">Core Competencies</h2>
          <p className="text-sm text-text-muted mb-4">
            The skills that make me a thorough and reliable QA engineer ♡
          </p>
          <SparkleDivider className="mx-auto w-40" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {profile.competencies.map((comp, i) => (
            <CompetencyCard key={comp.label} competency={comp} index={i} />
          ))}
        </div>
      </Card>
    </section>
  );
}
