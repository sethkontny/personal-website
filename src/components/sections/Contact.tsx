"use client";

import GradientButton from "@/components/ui/GradientButton";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/data/site";

export default function Contact() {
  return (
    <section className="py-24 relative" id="contact">
      <div className="max-w-3xl mx-auto px-6 text-center">
        {/* Section Header */}
        <ScrollReveal>
          <p className="text-accent font-mono text-sm mb-4">04. What&apos;s Next?</p>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Get In Touch
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-muted text-lg md:text-xl mb-10 max-w-xl mx-auto">
            I&apos;m currently open to new opportunities and collaborations. Whether you
            have a question, a project idea, or just want to say hi, my inbox is
            always open!
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton>
              <GradientButton href={`mailto:${siteConfig.email}`} external>
                Say Hello
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </GradientButton>
            </MagneticButton>
            <MagneticButton>
              <GradientButton href="/contact" variant="secondary">
                Contact Form
              </GradientButton>
            </MagneticButton>
          </div>
        </ScrollReveal>

        {/* Decorative Elements */}
        <ScrollReveal delay={400}>
          <div className="mt-20 flex items-center justify-center gap-8 text-muted">
            <div className="h-px w-16 bg-border" />
            <span className="text-sm">Let&apos;s build something amazing together</span>
            <div className="h-px w-16 bg-border" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
