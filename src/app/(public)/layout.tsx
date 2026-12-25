import Link from "next/link";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
              Antara Kita — Portal Voice Over
            </Link>
            <p className="text-xs text-slate-500">
              Audisi &amp; Pengumpulan Dialog Game Edukasi (Scene 1–8)
            </p>
          </div>
          <Link
            href="/admin"
            className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Admin
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}
