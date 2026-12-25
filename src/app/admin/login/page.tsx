import Image from "next/image";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { isAdminAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const authenticated = await isAdminAuthenticated();
  if (authenticated) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0d1412] px-4">
      <div className="animate-dialogue-reveal w-full max-w-sm rounded-2xl border-2 border-[#d98c3d]/45 bg-[#141e1b]/95 p-6 text-[#f3eedd] shadow-2xl shadow-black/50 backdrop-blur-md">
        <div className="relative mx-auto mb-3 h-16 w-28">
          <Image
            src="/images/logo-antara-kita.png"
            alt="Logo Antara Kita"
            fill
            sizes="112px"
            className="object-contain"
          />
        </div>
        <h1 className="text-center text-lg font-bold text-[#faf6ed]">
          Login Admin Portal VO
        </h1>
        <p className="mt-1 text-xs text-[#9cb0a6]">
          Masuk untuk melakukan kurasi audio dan mengelola data talent skripsi.
        </p>
        <div className="mt-5">
          <AdminLoginForm />
        </div>
      </div>
    </div>
  );
}
