import { TalentTable } from "@/components/admin/TalentTable";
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
          Data Diri Talent &amp; Dokumentasi Skripsi
        </h1>
        <p className="text-sm text-[#9cb0a6]">
          Daftar identitas talent privat beserta status persetujuan (Informed
          Consent) dan ekspor CSV.
        </p>
      </div>
      <TalentTable talents={talents} />
    </div>
  );
}
