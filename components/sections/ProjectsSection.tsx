"use client";

import { profile } from "@/lib/content/maha";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-20 md:px-6 scroll-mt-20"
    >
      <SectionHeading
        title="Projects"
        subtitle="Key projects where I ensured quality across web and mobile"
      />

      <div className="space-y-8 max-w-3xl mx-auto">
        {profile.projects.map((project, i) => (
          <Card
            key={project.name}
            className={`project-card hover:-translate-y-1 hover:shadow-lg transition-transform duration-300 ${
              i % 2 === 0 ? "md:mr-8" : "md:ml-8"
            }`}
            delay={i * 0.1}
          >
            <div className="flex items-start gap-3 mb-4">
              <span className="text-2xl">📱</span>
              <h2 className="text-xl font-bold text-text">{project.name}</h2>
            </div>
            <ul className="space-y-3">
              {project.highlights.map((highlight, j) => (
                <li key={j} className="flex gap-2 text-text-muted leading-relaxed">
                  <span className="text-pink-400 shrink-0">✦</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
