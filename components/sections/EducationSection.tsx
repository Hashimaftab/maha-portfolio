"use client";

import { profile } from "@/lib/content/maha";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-4 py-20 md:px-6 scroll-mt-20 bg-pink-100/30"
    >
      <SectionHeading
        title="Education"
        subtitle="Academic foundation in computer science"
      />

      <div className="grid gap-6 max-w-3xl mx-auto md:grid-cols-2">
        {profile.education.map((edu, i) => (
          <Card key={edu.degree} className="edu-card text-center" delay={i * 0.1}>
            <div className="mb-3 text-3xl">🎓</div>
            <h2 className="text-lg font-bold text-text mb-1">{edu.degree}</h2>
            <p className="text-rose-gold font-semibold mb-2">{edu.institution}</p>
            {edu.detail && (
              <p className="text-sm font-medium text-pink-400 mb-2">{edu.detail}</p>
            )}
            <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-sm text-text-muted">
              {edu.period}
            </span>
          </Card>
        ))}
      </div>
    </section>
  );
}
