import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clapperboard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  getCharacterAccentColor,
  getCharacterSlug,
  SCENE_OVERVIEWS,
} from "@/data/game-overview";
import { loadPortalDialogues } from "@/lib/portal-data";
import type { CharacterName } from "@/types";

export const dynamic = "force-dynamic";

export default async function ScenesPage() {
  const { dialogues, statusNotice } = await loadPortalDialogues();

  const charactersByScene = new Map<number, CharacterName[]>();
  const lineCountByScene = new Map<number, number>();

  for (const item of dialogues) {
    lineCountByScene.set(
      item.sceneNumber,
      (lineCountByScene.get(item.sceneNumber) ?? 0) + 1
    );
    const list = charactersByScene.get(item.sceneNumber) ?? [];
    if (!list.includes(item.characterName as CharacterName)) {
      list.push(item.characterName as CharacterName);
    }
    charactersByScene.set(item.sceneNumber, list);
  }

  return (
    <div className="space-y-7">
      {statusNotice && (
        <div className="rounded-2xl border border-[#d98c3d]/40 bg-[#d98c3d]/10 px-4 py-3 text-xs text-[#f3c485]">
          {statusNotice}
        </div>
      )}

      <section className="game-card-frame bg-notebook-grid animate-fade-up overflow-hidden rounded-2xl border-2 border-[#2e433b] bg-[#131d1a]/95">
        <div className="bg-ornament-strip h-1.5 w-full" />
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f3c485] transition hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Pilih Karakter
            </Link>
            <h1 className="mt-2 flex items-center gap-2 text-2xl font-extrabold text-[#faf6ed]">
              <Clapperboard className="h-6 w-6 text-[#d98c3d]" />
              Alur Cerita &amp; Penjelasan Scene (0–8)
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#b8c4be]">
              Kenali suasana dan kejadian di setiap scene game &ldquo;Antara
              Kita&rdquo;. Klik nama karakter di dalam kartu scene untuk
              langsung membuka dialognya pada scene tersebut.
            </p>
          </div>
          <Badge>9 Tahap Scene</Badge>
        </div>
      </section>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SCENE_OVERVIEWS.map((scene, idx) => {
          const sceneCharacters = charactersByScene.get(scene.sceneNumber) ?? [];
          const lineCount = lineCountByScene.get(scene.sceneNumber) ?? 0;

          return (
            <article
              key={scene.sceneNumber}
              style={{ animationDelay: `${idx * 45}ms` }}
              className="game-card-frame bg-notebook-grid animate-fade-up group flex flex-col overflow-hidden rounded-2xl border-2 border-[#2a3e37] bg-[#131d1a]/95 transition-all duration-300 hover:-translate-y-1 hover:border-[#d98c3d]/70"
            >
              <div className="relative h-44 overflow-hidden bg-[#0b1210]">
                <Image
                  src={scene.imagePath}
                  alt={`Scene ${scene.sceneNumber} - ${scene.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a100e] via-[#0a100e]/30 to-transparent" />
                <div className="absolute right-3 top-3">
                  <span className="rounded-full border border-[#2c4039] bg-[#0a100e]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#f3eedd] backdrop-blur-xs">
                    {lineCount} Dialog
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-[#faf6ed]">
                  <span className="rounded-md border border-[#d98c3d]/50 bg-[#0a100e]/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f3c485]">
                    Scene {scene.sceneNumber}
                  </span>
                  <h2 className="mt-1 text-base font-bold">{scene.title}</h2>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                <div className="space-y-2">
                  <p className="text-[11px] font-medium text-[#8ea399]">
                    {scene.location} • {scene.timeOfDay}
                  </p>
                  <p className="text-xs font-semibold text-[#f3c485]">
                    {scene.summary}
                  </p>
                  <p className="text-xs leading-relaxed text-[#c7d3cd]">
                    {scene.whatHappens}
                  </p>
                </div>

                {sceneCharacters.length > 0 && (
                  <div className="space-y-2 border-t border-[#24362f] pt-3">
                    <p className="text-[11px] font-medium text-[#8ea399]">
                      Isi suara karakter di scene ini:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {sceneCharacters.map((charName) => (
                        <Link
                          key={charName}
                          href={`/karakter/${getCharacterSlug(charName)}?scene=${scene.sceneNumber}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#2e433c] bg-[#0b1210] px-2.5 py-0.5 text-[11px] font-medium text-[#e3ddd0] transition hover:border-[#d98c3d] hover:text-[#f3c485]"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor:
                                getCharacterAccentColor(charName),
                            }}
                          />
                          {charName}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
