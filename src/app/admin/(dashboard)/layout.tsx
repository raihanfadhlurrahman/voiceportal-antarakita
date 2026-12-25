import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import { isAdminAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-[#0d1412] text-[#f3eedd]">
      <header className="sticky top-0 z-40 border-b border-[#253630] bg-[#0d1412]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/admin"
              className="flex items-center gap-2.5 font-bold text-[#faf6ed]"
            >
              <span className="relative h-8 w-11 shrink-0">
                <Image
                  src="/images/logo-antara-kita.png"
                  alt="Logo Antara Kita"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <span>Admin VO</span>
            </Link>
            <nav className="flex flex-wrap items-center gap-4 text-sm text-[#9cb0a6]">
              <Link href="/admin" className="transition hover:text-[#f3c485]">
                Kurasi Audio
              </Link>
              <Link
                href="/admin/talents"
                className="transition hover:text-[#f3c485]"
              >
                Data Talent &amp; CSV
              </Link>
              <Link
                href="/admin/dialogues"
                className="transition hover:text-[#f3c485]"
              >
                Kelola Naskah
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="rounded-xl border border-[#2c4039] bg-[#141e1b] px-3 py-1.5 text-xs font-medium text-[#d8e2dc] transition hover:border-[#d98c3d]/60 hover:text-[#f3c485]"
            >
              Lihat Portal Publik
            </Link>
            <AdminLogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
    </div>
  );
}
