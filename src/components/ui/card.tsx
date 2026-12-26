import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-xl border border-forest/15 bg-ivory/80 p-6 shadow-xs ${className}`}
      {...props}
    />
  );
}
