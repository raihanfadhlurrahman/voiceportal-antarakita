import { HomePortalClient } from "@/components/catalog/HomePortalClient";
import { loadPortalDialogues } from "@/lib/portal-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { dialogues, statusNotice } = await loadPortalDialogues();

  return (
    <div className="space-y-6">
      {statusNotice && (
        <div className="rounded-2xl border border-[#d98c3d]/40 bg-[#d98c3d]/10 px-4 py-3 text-xs text-[#f3c485]">
          {statusNotice}
        </div>
      )}

      <HomePortalClient dialogues={dialogues} />
    </div>
  );
}
