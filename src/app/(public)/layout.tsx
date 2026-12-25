import Image from "next/image";
import Link from "next/link";
import { FloatingContactWidget } from "@/components/catalog/FloatingContactWidget";
import { PublicNavLinks } from "@/components/catalog/PublicNavLinks";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a100e] text-[#f3eedd]">
      {/* Lapisan 1: Backdrop ilustrasi kelas remang + gradasi gelap */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <Image
          src="/images/hero-classroom.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.09] blur-[2px] saturate-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a100e]/85 via-[#0a100e]/75 to-[#0a100e]" />
      </div>

      {/* Lapisan 2: Corak batik geometris kawung halus */}
      <div
        className="bg-batik-pattern pointer-events-none fixed inset-0 z-0 opacity-90"
        aria-hidden="true"
      />

      {/* Lapisan 3: Partikel debu cahaya golden-hour */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <span className="animate-float-mote absolute left-[10%] top-[20%] h-2.5 w-2.5 rounded-full bg-[#d98c3d]/35 blur-[1px]" />
        <span
          className="animate-float-mote absolute left-[82%] top-[16%] h-3 w-3 rounded-full bg-[#d98c3d]/25 blur-[1px]"
          style={{ animationDelay: "1.6s" }}
        />
        <span
          className="animate-float-mote absolute left-[38%] top-[68%] h-2 w-2 rounded-full bg-[#5e8e73]/35 blur-[1px]"
          style={{ animationDelay: "2.9s" }}
        />
        <span
          className="animate-float-mote absolute left-[88%] top-[72%] h-2.5 w-2.5 rounded-full bg-[#3b729f]/30 blur-[1px]"
          style={{ animationDelay: "4.2s" }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#263831] bg-[#0a100e]/88 backdrop-blur-md">
        <div className="bg-ornament-strip h-1 w-full" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative h-10 w-14 shrink-0 transition duration-200 group-hover:scale-105">
              <Image
                src="/images/logo-antara-kita.png"
                alt="Logo Antara Kita"
                fill
                priority
                sizes="56px"
                className="object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
              />
            </div>
            <div>
              <span className="block text-base font-bold tracking-tight text-[#faf6ed] transition group-hover:text-[#f3c485]">
                Portal Voice Over
              </span>
              <span className="block text-[11px] text-[#9cb0a6]">
                Audisi &amp; Pengumpulan Dialog Game Edukasi
              </span>
            </div>
          </Link>

          <PublicNavLinks />
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-7">
        {children}
      </main>

      <FloatingContactWidget />
    </div>
  );
}
