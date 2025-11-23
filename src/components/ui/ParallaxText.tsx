"use client";

import { useEffect, useRef } from "react";

interface ParallaxTextProps {
  children: string;
  className?: string;
  speed?: number;
}

export default function ParallaxText({
  children,
  className = "",
  speed = 0.5,
}: ParallaxTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationId: number;
    let xPos = 0;

    const animate = () => {
      xPos -= speed;
      if (xPos <= -50) {
        xPos = 0;
      }
      container.style.transform = `translateX(${xPos}%)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [speed]);

  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div ref={containerRef} className={`inline-flex ${className}`}>
        <span className="mx-4">{children}</span>
        <span className="mx-4">{children}</span>
        <span className="mx-4">{children}</span>
        <span className="mx-4">{children}</span>
      </div>
    </div>
  );
}
