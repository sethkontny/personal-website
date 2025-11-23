"use client";

import { projects } from "@/data/site";
import GradientButton from "@/components/ui/GradientButton";
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function FeaturedProjects() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section className="py-24 relative" id="projects">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-accent font-mono">02.</span>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
            <div className="h-px bg-border flex-1 max-w-xs" />
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="space-y-32">
          {featuredProjects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={index * 100}
            >
              <div
                className={`relative flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-center gap-8 group`}
              >
                {/* Project Image */}
                <div className="relative w-full lg:w-3/5">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-card border border-border group-hover:border-accent/30 transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent-secondary/20 group-hover:opacity-0 transition-opacity duration-500" />
                    <div className="w-full h-full flex items-center justify-center text-muted group-hover:scale-105 transition-transform duration-700">
                      <svg
                        className="w-16 h-16"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div
                  className={`w-full lg:w-2/5 ${
                    index % 2 === 0 ? "lg:-ml-20" : "lg:-mr-20"
                  } relative z-10`}
                >
                  <p className="text-accent font-mono text-sm mb-2">
                    Featured Project
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 hover:text-accent transition-colors">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <div className="glass rounded-xl p-6 mb-4 hover:border-accent/20 transition-colors">
                    <p className="text-muted leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-sm font-mono text-accent-tertiary hover:text-accent transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <MagneticButton>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-muted hover:text-accent transition-colors"
                        aria-label="GitHub"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-muted hover:text-accent transition-colors"
                        aria-label="External Link"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* View All Projects Link */}
        <ScrollReveal delay={300}>
          <div className="text-center mt-20">
            <MagneticButton>
              <GradientButton href="/projects" variant="secondary">
                View All Projects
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
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </GradientButton>
            </MagneticButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
