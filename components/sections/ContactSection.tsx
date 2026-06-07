"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { profile } from "@/lib/content/maha";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { EnvelopeIcon } from "@/components/decorative/EnvelopeIcon";
import { LinkedInIcon } from "@/components/decorative/LinkedInIcon";
import { fadeUp, defaultTransition } from "@/lib/animations/variants";

const contactItems: {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
}[] = [
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/-/g, "")}`,
    icon: <span className="text-3xl">📞</span>,
  },
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: <span className="text-3xl">💌</span>,
  },
  {
    label: "LinkedIn",
    value: profile.linkedin,
    href: profile.linkedinUrl,
    icon: <LinkedInIcon size={36} className="mx-auto" />,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-20 md:px-6 scroll-mt-20"
    >
      <SectionHeading
        title="Contact"
        subtitle="Let's connect — I'd love to hear from you!"
      />

      <div className="flex flex-col items-center gap-10 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={defaultTransition}
        >
          <EnvelopeIcon size={100} className="animate-float motion-reduce:animate-none" />
        </motion.div>

        <div className="grid w-full gap-6 md:grid-cols-3">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ ...defaultTransition, delay: i * 0.1 }}
            >
              <a
                href={item.href}
                target={item.label === "LinkedIn" ? "_blank" : undefined}
                rel={item.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              >
                <Card className="text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full">
                  <div className="mb-3 flex justify-center">{item.icon}</div>
                  <h2 className="font-bold text-text mb-1">{item.label}</h2>
                  <p className="text-sm text-text-muted break-all">{item.value}</p>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
