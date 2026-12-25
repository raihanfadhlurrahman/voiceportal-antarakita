import { AdminSubmissionsClient } from "@/components/admin/AdminSubmissionsClient";
import { getProductionProgressStats } from "@/db/queries/dialogues";
import { getAdminSubmissions } from "@/db/queries/submissions";
import type { AdminSubmissionItem, DialogueProgressStat } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let items: AdminSubmissionItem[] = [];
  let productionStats: {
    totalDialogues: number;
    selectedDialoguesCount: number;
    byCharacter: DialogueProgressStat[];
    byScene: DialogueProgressStat[];
  } = {
    totalDialogues: 0,
    selectedDialoguesCount: 0,
    byCharacter: [],
    byScene: [],
  };

  if (process.env.DATABASE_URL) {
    try {
      const [loadedItems, loadedStats] = await Promise.all([
        getAdminSubmissions(),
        getProductionProgressStats(),
      ]);
      items = loadedItems;
      productionStats = {
        totalDialogues: loadedStats.totalDialogues,
        selectedDialoguesCount: loadedStats.selectedDialoguesCount,
        byCharacter: loadedStats.byCharacter,
        byScene: loadedStats.byScene,
      };
    } catch (error) {
      console.error("Gagal memuat dashboard kurasi admin:", error);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-[#faf6ed]">
          Dashboard Kurasi Audio
        </h1>
        <p className="text-sm text-[#9cb0a6]">
          Pantau kelengkapan suara tiap karakter &amp; scene, kurasi rekaman
          (Pilih / Tolak / Hapus), salin Credits game, dan unduh paket ZIP siap
          Unity.
        </p>
      </div>
      <AdminSubmissionsClient
        initialItems={items}
        productionStats={productionStats}
      />
    </div>
  );
}
