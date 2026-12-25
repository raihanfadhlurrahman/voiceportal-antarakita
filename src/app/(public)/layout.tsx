import Link from "next/link";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0d1412] text-[#f3eedd]">
      {/* Partikel cahaya debu atmosferis seperti di cutscene game */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <span className="animate-float-mote absolute left-[12%] top-[18%] h-2 w-2 rounded-full bg-[#d98c3d]/30 blur-[1px]" />
        <span
          className="animate-float-mote absolute left-[78%] top-[24%] h-2.5 w-2.5 rounded-full bg-[#d98c3d]/25 blur-[1px]"
          style={{ animationDelay: "1.8s" }}
        />
        <span
          className="animate-float-mote absolute left-[42%] top-[62%] h-1.5 w-1.5 rounded-full bg-[#5e8e73]/30 blur-[1px]"
          style={{ animationDelay: "3.1s" }}
        />
        <span
          className="animate-float-mote absolute left-[86%] top-[74%] h-2 w-2 rounded-full bg-[#3b729f]/25 blur-[1px]"
          style={{ animationDelay: "4.4s" }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#253630] bg-[#0d1412]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-[#d98c3d] shadow-[0_0_12px_rgba(217,140,61,0.7)]" />
            <div>
              <Link
                href="/"
                className="text-lg font-bold tracking-tight text-[#f3eedd] transition hover:text-[#f3c485]"
              >
                Antara Kita — Portal Voice Over
              </Link>
              <p className="text-xs text-[#9cb0a6]">
                Audisi &amp; Pengumpulan Dialog Game Edukasi (Scene 0–8)
              </p>
            </div>
          </div>
          <Link
            href="/admin"
            className="rounded-xl border border-[#2c4039] bg-[#141e1b] px-3.5 py-1.5 text-xs font-medium text-[#d8e2dc] transition hover:border-[#d98c3d]/60 hover:bg-[#1b2824] hover:text-[#f3c485]"
          >
            Admin
          </Link>
        </div>
      </header>
      <main className="relative z-10 mx-auto max-w-6xl px-4 py-7">{children}</main>
    </div>
  );
}
