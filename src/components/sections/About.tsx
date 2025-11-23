"use client";

import { skills } from "@/data/site";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function About() {
  return (
    <section className="py-24 relative" id="about">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-accent font-mono">01.</span>
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* About Text */}
          <div className="lg:col-span-3 space-y-6">
            <ScrollReveal delay={100}>
              <p className="text-muted leading-relaxed text-lg">
                Hello! I&apos;m a passionate developer who loves creating things
                that live on the internet. My journey in web development started
                back when I first discovered the magic of turning ideas into
                interactive experiences.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-muted leading-relaxed text-lg">
                Fast-forward to today, and I&apos;ve had the privilege of working
                at{" "}
                <span className="text-accent">
                  startups, digital agencies, and large corporations
                </span>
                . My main focus these days is building accessible, inclusive
                products and digital experiences that make a difference.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="text-muted leading-relaxed text-lg">
                When I&apos;m not coding, you&apos;ll find me exploring new
                technologies, contributing to open source projects, or enjoying a
                good cup of coffee while reading about the latest in tech.
              </p>
            </ScrollReveal>

            {/* Skills */}
            <ScrollReveal delay={400}>
              <div className="pt-6">
                <h3 className="text-lg font-semibold mb-6">
                  Technologies I work with:
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {skills.map((skill, index) => (
                    <ScrollReveal key={skill.name} delay={500 + index * 100} direction="left">
                      <div className="space-y-2 group">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground group-hover:text-accent transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-muted">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-card rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-accent to-accent-secondary rounded-full transition-all duration-1000 group-hover:from-accent-secondary group-hover:to-accent-tertiary"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Profile Image */}
          <ScrollReveal direction="right" delay={300} className="lg:col-span-2">
            <div className="relative group">
              {/* Image Container */}
              <div className="relative aspect-square rounded-xl overflow-hidden bg-card border-2 border-accent/20 group-hover:border-accent/50 transition-all duration-500">
                <div className="w-full h-full flex items-center justify-center text-muted bg-gradient-to-br from-accent/10 to-accent-secondary/10 group-hover:from-accent/20 group-hover:to-accent-secondary/20 transition-all duration-500">
                  <svg
                    className="w-24 h-24 group-hover:scale-110 transition-transform duration-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
              </div>

              {/* Decorative Border */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent rounded-xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
