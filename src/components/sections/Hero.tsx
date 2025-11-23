"use client";

import { useEffect, useState } from "react";
import GradientButton from "@/components/ui/GradientButton";
import AnimatedBlob from "@/components/ui/AnimatedBlob";
import MagneticButton from "@/components/ui/MagneticButton";
import ParallaxText from "@/components/ui/ParallaxText";
import { siteConfig } from "@/data/site";

const roles = ["Developer", "Designer", "Creator", "Problem Solver"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < currentRole.length) {
            setDisplayText(currentRole.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Blobs with parallax */}
      <div
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <AnimatedBlob
          color="accent"
          className="w-[600px] h-[600px] -top-40 -right-40 opacity-30"
        />
        <AnimatedBlob
          color="secondary"
          className="w-[500px] h-[500px] -bottom-20 -left-20 opacity-20"
        />
        <AnimatedBlob
          color="tertiary"
          className="w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Greeting */}
        <p className="text-accent font-mono text-sm md:text-base mb-4 animate-slide-up opacity-0 stagger-1">
          Hi, my name is
        </p>

        {/* Name with 3D effect */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 animate-slide-up opacity-0 stagger-2"
          style={{
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${mousePosition.x * 0.05}deg)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <span className="gradient-text">{siteConfig.name}</span>
        </h1>

        {/* Animated Role */}
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-muted mb-6 animate-slide-up opacity-0 stagger-3">
          I&apos;m a{" "}
          <span className="text-foreground relative">
            {displayText}
            <span className="animate-pulse text-accent">|</span>
          </span>
        </h2>

        {/* Description */}
        <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-slide-up opacity-0 stagger-4">
          {siteConfig.description}
        </p>

        {/* CTA Buttons with Magnetic effect */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up opacity-0 stagger-5">
          <MagneticButton>
            <GradientButton href="/projects">
              View My Work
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
          <MagneticButton>
            <GradientButton href="/contact" variant="secondary">
              Get In Touch
            </GradientButton>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-muted"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

      {/* Marquee Text */}
      <div className="absolute bottom-0 left-0 right-0 py-6 bg-gradient-to-r from-transparent via-accent/5 to-transparent">
        <ParallaxText className="text-6xl md:text-8xl font-bold text-foreground/5" speed={0.3}>
          CREATIVE DEVELOPER DESIGNER INNOVATOR
        </ParallaxText>
      </div>
    </section>
  );
}
