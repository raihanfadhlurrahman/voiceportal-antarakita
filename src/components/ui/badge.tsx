import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "success" | "warning";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-[#d98c3d]/20 text-[#f3c485] border border-[#d98c3d]/40",
    secondary: "bg-[#1e2d28] text-[#c7d3cd] border border-[#2e433c]",
    success: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/35",
    warning: "bg-amber-500/15 text-amber-300 border border-amber-500/35",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
