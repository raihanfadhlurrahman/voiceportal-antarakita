import { AdminTalentsClient } from "@/components/admin/AdminTalentsClient";
import { getAdminTalents } from "@/db/queries/talents";
import type { AdminTalentItem } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminTalentsPage() {
  let talents: AdminTalentItem[] = [];
  if (process.env.DATABASE_URL) {
    try {
      talents = await getAdminTalents();
    } catch (error) {
      console.error("Gagal memuat data talent admin:", error);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-[#faf6ed]">
          Data Diri Talent &amp; Verifikasi Audisi
        </h1>
        <p className="text-sm text-[#9cb0a6]">
          Verifikasi Nomor HP &amp; Gmail talent yang lolos audisi agar dapat
          melanjutkan ke dialog penuh, serta ekspor CSV untuk dokumentasi
          skripsi.
        </p>
      </div>
      <AdminTalentsClient initialTalents={talents} />
    </div>
  );
}
