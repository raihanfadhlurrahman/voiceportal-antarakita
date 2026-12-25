import { AdminDialoguesClient } from "@/components/admin/AdminDialoguesClient";
import { getAdminDialogues } from "@/db/queries/dialogues";
import type { AdminDialogueItem } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDialoguesPage() {
  let dialogues: AdminDialogueItem[] = [];
  if (process.env.DATABASE_URL) {
    try {
      dialogues = await getAdminDialogues();
    } catch (error) {
      console.error("Gagal memuat naskah dialog admin:", error);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-[#faf6ed]">
          Kelola Naskah &amp; Dialog Contoh Audisi
        </h1>
        <p className="text-sm text-[#9cb0a6]">
          Tambah, ubah teks atau arahan emosi, tentukan dialog contoh audisi,
          atau hapus baris naskah secara langsung.
        </p>
      </div>
      <AdminDialoguesClient initialDialogues={dialogues} />
    </div>
  );
}
