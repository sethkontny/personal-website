import Link from "next/link";

interface GradientButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  external?: boolean;
}

export default function GradientButton({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: GradientButtonProps) {
  const baseClasses =
    "inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300";

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-accent via-accent-secondary to-accent-tertiary text-white hover:opacity-90 hover:scale-105 animate-gradient glow-accent",
    secondary:
      "border border-border hover:border-accent/50 text-foreground hover:text-accent bg-card/50",
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
