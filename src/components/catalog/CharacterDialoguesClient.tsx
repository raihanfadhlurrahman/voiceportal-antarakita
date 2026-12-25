"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clapperboard, Mic } from "lucide-react";
import { DialogueCard } from "@/components/catalog/DialogueCard";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  CHARACTER_PROFILES,
  GAME_INFO,
  SCENE_OVERVIEWS,
  type CharacterProfile,
} from "@/data/game-overview";
import type { PublicDialogueWithSubmissions } from "@/types";

interface CharacterDialoguesClientProps {
  profile: CharacterProfile;
  initialDialogues: PublicDialogueWithSubmissions[];
  initialSceneFilter?: string;
  isPreviewMode?: boolean;
}

export function CharacterDialoguesClient({
  profile,
  initialDialogues,
  initialSceneFilter = "all",
  isPreviewMode = false,
}: CharacterDialoguesClientProps) {
  const router = useRouter();
  const [dialogues, setDialogues] =
    useState<PublicDialogueWithSubmissions[]>(initialDialogues);
  const [selectedScene, setSelectedScene] =
    useState<string>(initialSceneFilter);
  const [searchQuery, setSearchQuery] = useState("");

  const availableScenes = useMemo(() => {
    const counts = new Map<number, number>();
    for (const item of dialogues) {
      counts.set(item.sceneNumber, (counts.get(item.sceneNumber) ?? 0) + 1);
    }

    return SCENE_OVERVIEWS.filter((s) => counts.has(s.sceneNumber)).map(
      (scene) => ({
        ...scene,
        lineCount: counts.get(scene.sceneNumber) ?? 0,
      })
    );
  }, [dialogues]);

  const totalSubmissions = useMemo(
    () => dialogues.reduce((sum, item) => sum + item.submissions.length, 0),
    [dialogues]
  );

  const filteredDialogues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return dialogues.filter((item) => {
      if (
        selectedScene !== "all" &&
        item.sceneNumber !== Number(selectedScene)
      ) {
        return false;
      }

      if (query) {
        const haystack = [
          item.dialogueText,
          item.sceneTitle,
          item.sectionLabel,
          item.emotionDirection ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }, [dialogues, searchQuery, selectedScene]);

  const activeSceneOverview = useMemo(() => {
    if (selectedScene === "all") return null;
    return (
      SCENE_OVERVIEWS.find((s) => s.sceneNumber === Number(selectedScene)) ??
      null
    );
  }, [selectedScene]);

  async function refreshCharacterDialogues() {
    try {
      const res = await fetch(
        `/api/dialogues?character=${encodeURIComponent(profile.name)}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          dialogues?: PublicDialogueWithSubmissions[];
        };
        if (data.dialogues) {
          setDialogues(data.dialogues);
        }
      }
    } finally {
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      {/* Bar Navigasi & Quick Switcher Antar Karakter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#2a3e37] bg-[#131d1a] px-3 py-1.5 text-xs font-semibold text-[#f3c485] transition hover:border-[#d98c3d]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Semua Karakter
        </Link>

        <div className="flex flex-wrap items-center gap-1.5">
          {CHARACTER_PROFILES.map((item) => {
            const active = item.slug === profile.slug;
            return (
              <Link
                key={item.slug}
                href={`/karakter/${item.slug}`}
                style={
                  active
                    ? { backgroundColor: item.accentColor, borderColor: item.accentColor }
                    : undefined
                }
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? "text-white shadow"
                    : "border-[#2a3e37] bg-[#131d1a] text-[#b8c4be] hover:border-[#d98c3d]/60 hover:text-[#faf6ed]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Kartu Spotlight Karakter Terpilih */}
      <section
        className="game-card-frame bg-notebook-grid animate-fade-up overflow-hidden rounded-2xl border-2 bg-[#131d1a]/95"
        style={{ borderColor: `${profile.accentColor}99` }}
      >
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: profile.accentColor }}
        />
        <div className="grid sm:grid-cols-12">
          <div className="relative h-56 overflow-hidden bg-[#182420] sm:col-span-3 sm:h-auto sm:min-h-[190px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${profile.accentColor}40, transparent 72%)`,
              }}
            />
            {profile.imagePath ? (
              <Image
                src={profile.imagePath}
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center bg-[#0b1210]">
                <Image
                  src={GAME_INFO.heroImage}
                  alt="Narator Antara Kita"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover opacity-35"
                />
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d98c3d]/55 bg-[#131d1a]/85">
                  <Mic className="h-7 w-7 text-[#f3c485]" />
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between space-y-3 p-5 sm:col-span-9">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-[#faf6ed]">
                    {profile.name}
                  </h1>
                  <Badge>{profile.roleLabel}</Badge>
                </div>
                <div className="flex gap-1.5">
                  <Badge variant="secondary">{dialogues.length} Dialog</Badge>
                  <Badge variant={totalSubmissions > 0 ? "success" : "default"}>
                    {totalSubmissions} Audio Masuk
                  </Badge>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#d7dfd9]">
                {profile.shortBio}
              </p>
              <p className="rounded-xl border border-[#263932] bg-[#0b1210]/90 px-3.5 py-2 text-xs text-[#b8c4be]">
                <strong className="text-[#f3c485]">Arahan Karakter Suara:</strong>{" "}
                {profile.voiceProfile}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8ea399]">
              <span>Nuansa: {profile.toneBadge}</span>
              <Link
                href="/scenes"
                className="inline-flex items-center gap-1 font-semibold text-[#f3c485] hover:underline"
              >
                <Clapperboard className="h-3.5 w-3.5" />
                Lihat Ringkasan Semua Scene
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Scene Khusus Karakter Ini + Search */}
      <section className="game-card-frame bg-notebook-grid space-y-4 rounded-2xl border border-[#2a3e37] bg-[#131d1a]/90 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedScene("all")}
            className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedScene === "all"
                ? "bg-[#d98c3d] font-bold text-[#0a100e]"
                : "border border-[#2c4039] bg-[#0b1210] text-[#c7d3cd] hover:border-[#d98c3d]/60"
            }`}
          >
            Semua Scene ({dialogues.length})
          </button>

          {availableScenes.map((scene) => {
            const active = selectedScene === String(scene.sceneNumber);
            return (
              <button
                key={scene.sceneNumber}
                type="button"
                onClick={() => setSelectedScene(String(scene.sceneNumber))}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-[#d98c3d] font-bold text-[#0a100e]"
                    : "border border-[#2c4039] bg-[#0b1210] text-[#c7d3cd] hover:border-[#d98c3d]/60"
                }`}
              >
                Scene {scene.sceneNumber}: {scene.title} ({scene.lineCount})
              </button>
            );
          })}
        </div>

        {/* Konteks Scene Aktif jika sedang memilih 1 scene */}
        {activeSceneOverview && (
          <div className="flex flex-col gap-3 rounded-xl border border-[#2c4039] bg-[#0b1210]/90 p-3 sm:flex-row sm:items-center">
            <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-lg sm:w-36">
              <Image
                src={activeSceneOverview.imagePath}
                alt={activeSceneOverview.title}
                fill
                sizes="150px"
                className="object-cover"
              />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#f3c485]">
                Konteks Scene {activeSceneOverview.sceneNumber}:{" "}
                {activeSceneOverview.title} ({activeSceneOverview.location})
              </p>
              <p className="text-xs leading-relaxed text-[#c7d3cd]">
                {activeSceneOverview.whatHappens}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="w-full sm:max-w-xs">
            <Input
              type="search"
              placeholder={`Cari kata kunci dialog ${profile.name}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <span className="text-xs text-[#9cb0a6]">
            Menampilkan {filteredDialogues.length} baris dialog
          </span>
        </div>
      </section>

      {/* Daftar Dialog Karakter */}
      <section className="animate-dialogue-reveal space-y-4">
        {filteredDialogues.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#2c4039] bg-[#131d1a]/80 p-8 text-center text-sm text-[#9cb0a6]">
            Tidak ada dialog {profile.name} yang cocok dengan filter ini.
          </div>
        ) : (
          filteredDialogues.map((dialogue) => (
            <DialogueCard
              key={dialogue.id}
              dialogue={dialogue}
              previewOnly={isPreviewMode}
              onSubmissionSuccess={refreshCharacterDialogues}
            />
          ))
        )}
      </section>
    </div>
  );
}
