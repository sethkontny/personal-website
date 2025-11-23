"use client";

interface AnimatedBlobProps {
  className?: string;
  color?: "accent" | "secondary" | "tertiary";
}

export default function AnimatedBlob({
  className = "",
  color = "accent",
}: AnimatedBlobProps) {
  const colorClasses = {
    accent: "from-accent/30 to-accent/10",
    secondary: "from-accent-secondary/30 to-accent-secondary/10",
    tertiary: "from-accent-tertiary/30 to-accent-tertiary/10",
  };

  return (
    <div
      className={`absolute bg-gradient-to-br ${colorClasses[color]} blur-3xl animate-blob ${className}`}
    />
  );
}
