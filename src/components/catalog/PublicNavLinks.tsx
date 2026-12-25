"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard, Shield, Users } from "lucide-react";

export function PublicNavLinks() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname.startsWith("/karakter");
  const isScenes = pathname.startsWith("/scenes");

  return (
    <nav className="flex items-center gap-2">
      <Link
        href="/"
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
          isHome
            ? "bg-[#d98c3d] text-[#0a100e] shadow-sm shadow-[#d98c3d]/30"
            : "border border-[#2a3e37] bg-[#131d1a] text-[#c7d3cd] hover:border-[#d98c3d]/60 hover:text-[#f3c485]"
        }`}
      >
        <Users className="h-3.5 w-3.5" />
        Karakter
      </Link>

      <Link
        href="/scenes"
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
          isScenes
            ? "bg-[#d98c3d] text-[#0a100e] shadow-sm shadow-[#d98c3d]/30"
            : "border border-[#2a3e37] bg-[#131d1a] text-[#c7d3cd] hover:border-[#d98c3d]/60 hover:text-[#f3c485]"
        }`}
      >
        <Clapperboard className="h-3.5 w-3.5" />
        Alur Scene
      </Link>

      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#2a3e37] bg-[#131d1a] px-3 py-1.5 text-xs font-medium text-[#9cb0a6] transition hover:border-[#d98c3d]/60 hover:text-[#f3c485]"
      >
        <Shield className="h-3.5 w-3.5" />
        Admin
      </Link>
    </nav>
  );
}
