import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "flex h-9 w-full rounded-xl border border-[#2c4039] bg-[#0f1715] px-3 py-1 text-sm text-[#f3eedd] placeholder:text-[#6f837a] focus:border-[#d98c3d] focus:outline-none focus:ring-1 focus:ring-[#d98c3d]/40 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}
