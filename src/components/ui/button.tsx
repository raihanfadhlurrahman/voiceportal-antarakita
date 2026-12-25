import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "destructive" | "ghost";
  size?: "default" | "sm";
}

export function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonProps) {
  const variants = {
    default:
      "bg-[#d98c3d] text-[#0d1412] font-semibold shadow-sm shadow-[#d98c3d]/20 hover:bg-[#e59b4c] active:scale-[0.98]",
    outline:
      "border border-[#2e433c] bg-[#17231f] text-[#f3eedd] hover:border-[#d98c3d]/60 hover:bg-[#1f2f2a] active:scale-[0.98]",
    destructive:
      "bg-[#b83b3b] text-[#faf6ed] hover:bg-[#cc4747] active:scale-[0.98]",
    ghost: "text-[#b8c4be] hover:bg-[#1b2824] hover:text-[#f3eedd]",
  };
  const sizes = {
    default: "h-9 px-4 py-2 text-sm",
    sm: "h-8 px-3 text-xs",
  };

  return (
    <button
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
