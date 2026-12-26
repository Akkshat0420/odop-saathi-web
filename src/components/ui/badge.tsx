import type { HTMLAttributes } from "react";

type BadgeVariant = "forest" | "sage" | "gold" | "terracotta";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  forest: "bg-forest text-ivory",
  sage: "bg-sage text-forest border border-forest/15",
  gold: "bg-gold/20 text-charcoal border border-gold/45",
  terracotta: "bg-terracotta/15 text-terracotta border border-terracotta/30",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "sage",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    />
  );
}
