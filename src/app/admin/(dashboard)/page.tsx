import { AdminSubmissionsClient } from "@/components/admin/AdminSubmissionsClient";
import { getAdminSubmissions } from "@/db/queries/submissions";
import type { AdminSubmissionItem } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let items: AdminSubmissionItem[] = [];
  if (process.env.DATABASE_URL) {
    try {
      items = await getAdminSubmissions();
    } catch (error) {
      console.error("Gagal memuat submissions admin:", error);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          Dashboard Kurasi Audio
        </h1>
        <p className="text-sm text-slate-500">
          Putar rekaman, tandai terpilih, unduh file terstruktur, atau hapus
          rekaman.
        </p>
      </div>
      <AdminSubmissionsClient initialItems={items} />
    </div>
  );
}
