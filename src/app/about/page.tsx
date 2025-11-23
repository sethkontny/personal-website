import { Metadata } from "next";
import { skills, experiences, certifications, education } from "@/data/site";
import AnimatedBlob from "@/components/ui/AnimatedBlob";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Seth Kontny - Digital Financial Technologist, Full Stack Developer, and Fintech Innovator.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 relative">
      {/* Background Elements */}
      <AnimatedBlob
        color="accent"
        className="w-[400px] h-[400px] top-20 -right-20 opacity-20"
      />
      <AnimatedBlob
        color="secondary"
        className="w-[300px] h-[300px] bottom-40 -left-10 opacity-15"
      />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-accent font-mono text-sm mb-4">About Me</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              My <span className="gradient-text">Story</span>
            </h1>
            <div className="h-1 w-20 bg-gradient-to-r from-accent to-accent-secondary rounded-full" />
          </div>
        </ScrollReveal>

        {/* Bio Section */}
        <div className="grid lg:grid-cols-3 gap-12 mb-20">
          {/* Photo */}
          <ScrollReveal direction="left" className="lg:col-span-1">
            <div className="relative group">
              <div className="aspect-square rounded-2xl overflow-hidden bg-card border-2 border-border group-hover:border-accent/50 transition-all duration-300">
                <div className="w-full h-full flex items-center justify-center text-muted bg-gradient-to-br from-accent/10 to-accent-secondary/10">
                  <svg
                    className="w-20 h-20"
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
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-accent rounded-2xl -z-10" />
            </div>
          </ScrollReveal>

          {/* Bio Text */}
          <div className="lg:col-span-2 space-y-6">
            <ScrollReveal delay={100}>
              <p className="text-lg text-muted leading-relaxed">
                I&apos;m a <span className="text-foreground">Digital Financial Technologist</span> based in the Detroit Metropolitan Area,
                combining expertise in software development with deep knowledge of financial markets. My passion lies at the intersection
                of technology and finance, where I build innovative solutions that bridge these two worlds.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-lg text-muted leading-relaxed">
                With experience spanning <span className="text-accent">cryptocurrency trading</span>,
                <span className="text-accent-secondary"> mobile app development</span>, and
                <span className="text-accent-tertiary"> healthcare technology</span>, I bring a unique perspective
                to every project. I&apos;ve founded multiple ventures, including a healthcare tech startup and an investment firm
                focused on cryptocurrency derivatives.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="text-lg text-muted leading-relaxed">
                I thrive on solving complex problems and turning innovative ideas into reality. Whether it&apos;s building
                cross-platform applications, analyzing market trends, or developing AI-powered solutions, I&apos;m always
                pushing the boundaries of what&apos;s possible.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Skills Section */}
        <ScrollReveal>
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Skills & Technologies
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <ScrollReveal key={skill.name} delay={index * 50}>
                  <div className="glass rounded-xl p-6 hover-lift">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-background rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-accent-secondary rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Experience Section */}
        <ScrollReveal>
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Experience</h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="relative pl-8 border-l-2 border-border hover:border-accent transition-colors">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent" />
                    <div className="glass rounded-xl p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                        <h3 className="text-xl font-bold">{exp.role}</h3>
                        <span className="text-sm text-accent font-mono">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-accent-tertiary font-medium mb-3">
                        {exp.company}
                      </p>
                      <p className="text-muted">{exp.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Certifications */}
        <ScrollReveal>
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="glass rounded-xl p-6 hover-lift">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <h3 className="font-bold mb-2">{cert.name}</h3>
                    <p className="text-sm text-muted">{cert.issuer}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Education */}
        <ScrollReveal>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Education</h2>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="glass rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <h3 className="font-bold">{edu.institution}</h3>
                      <p className="text-muted">{edu.degree}</p>
                    </div>
                    {edu.period && (
                      <span className="text-sm text-accent font-mono">{edu.period}</span>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
