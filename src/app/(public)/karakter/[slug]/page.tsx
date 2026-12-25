import { notFound } from "next/navigation";
import { CharacterDialoguesClient } from "@/components/catalog/CharacterDialoguesClient";
import { getCharacterBySlug } from "@/data/game-overview";
import { loadPortalDialogues } from "@/lib/portal-data";

export const dynamic = "force-dynamic";

export default async function CharacterPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ scene?: string }>;
}) {
  const { slug } = await params;
  const { scene } = await searchParams;

  const profile = getCharacterBySlug(slug);
  if (!profile) {
    notFound();
  }

  const { dialogues, isPreviewMode, statusNotice } = await loadPortalDialogues(
    profile.name
  );

  const validInitialScene =
    scene && /^\d+$/.test(scene) && dialogues.some((d) => d.sceneNumber === Number(scene))
      ? scene
      : "all";

  return (
    <div className="space-y-6">
      {statusNotice && (
        <div className="rounded-2xl border border-[#d98c3d]/40 bg-[#d98c3d]/10 px-4 py-3 text-xs text-[#f3c485]">
          {statusNotice}
        </div>
      )}

      <CharacterDialoguesClient
        profile={profile}
        initialDialogues={dialogues}
        initialSceneFilter={validInitialScene}
        isPreviewMode={isPreviewMode}
      />
    </div>
  );
}
