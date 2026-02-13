"use client";

import Image from "next/image";
import { siteConfig, skills } from "@/lib/data";
import ScrollReveal from "./scroll-reveal";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <h2 className="mb-16 text-center text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            About <span className="text-accent">Me</span>
          </h2>
        </ScrollReveal>

        <div className="grid items-center gap-12 md:grid-cols-5">
          {/* Avatar */}
          <ScrollReveal className="md:col-span-2">
            <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-2xl border-2 border-border sm:w-64">
              <Image
                src={siteConfig.avatar}
                alt={siteConfig.name}
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Bio + Skills */}
          <ScrollReveal className="md:col-span-3" delay={0.1}>
            <p className="mb-6 whitespace-pre-line text-muted leading-relaxed">
              {siteConfig.bio}
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-accent-light px-3 py-1 text-xs font-medium text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
