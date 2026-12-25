import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#283a34] bg-[#141e1b]/90 p-4 text-[#f3eedd] shadow-lg shadow-black/25 backdrop-blur-md",
        className
      )}
      {...props}
    />
  );
}
