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
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
        <h1 className="text-lg font-semibold text-slate-900">
          Login Admin Portal VO
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Masuk untuk melakukan kurasi audio dan mengelola data talent skripsi.
        </p>
        <div className="mt-5">
          <AdminLoginForm />
        </div>
      </div>
    </div>
  );
}
