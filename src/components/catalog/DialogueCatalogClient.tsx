"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  ChevronRight,
  Clapperboard,
  Mic,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { DialogueCard } from "@/components/catalog/DialogueCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CHARACTER_PROFILES,
  GAME_INFO,
  SCENE_OVERVIEWS,
  type CharacterProfile,
} from "@/data/game-overview";
import type { CharacterName, PublicDialogueWithSubmissions } from "@/types";

interface DialogueCatalogClientProps {
  initialDialogues: PublicDialogueWithSubmissions[];
  isPreviewMode?: boolean;
}

export function DialogueCatalogClient({
  initialDialogues,
  isPreviewMode = false,
}: DialogueCatalogClientProps) {
  const router = useRouter();
  const dialogueSectionRef = useRef<HTMLElement | null>(null);

  const [dialogues, setDialogues] =
    useState<PublicDialogueWithSubmissions[]>(initialDialogues);
  const [selectedCharacter, setSelectedCharacter] =
    useState<CharacterName | null>(null);
  const [selectedScene, setSelectedScene] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Hitung statistik dialog & rekaman per karakter
  const characterStats = useMemo(() => {
    const stats = new Map<
      string,
      { lineCount: number; submissionCount: number; scenes: number[] }
    >();

    for (const item of dialogues) {
      const entry = stats.get(item.characterName) ?? {
        lineCount: 0,
        submissionCount: 0,
        scenes: [],
      };
      entry.lineCount += 1;
      entry.submissionCount += item.submissions.length;
      if (!entry.scenes.includes(item.sceneNumber)) {
        entry.scenes.push(item.sceneNumber);
      }
      stats.set(item.characterName, entry);
    }

    for (const entry of stats.values()) {
      entry.scenes.sort((a, b) => a - b);
    }

    return stats;
  }, [dialogues]);

  // Daftar karakter unik per scene untuk chip interaktif pada kartu Scene
  const charactersByScene = useMemo(() => {
    const map = new Map<number, CharacterName[]>();
    for (const item of dialogues) {
      const list = map.get(item.sceneNumber) ?? [];
      if (!list.includes(item.characterName as CharacterName)) {
        list.push(item.characterName as CharacterName);
      }
      map.set(item.sceneNumber, list);
    }
    return map;
  }, [dialogues]);

  const playerProfile = CHARACTER_PROFILES.find((c) => c.isPlayer)!;
  const otherProfiles = CHARACTER_PROFILES.filter((c) => !c.isPlayer);

  const activeProfile: CharacterProfile | null = useMemo(() => {
    if (!selectedCharacter) return null;
    return (
      CHARACTER_PROFILES.find((c) => c.name === selectedCharacter) ?? null
    );
  }, [selectedCharacter]);

  // Scene yang relevan hanya untuk karakter yang sedang dipilih
  const availableScenesForCharacter = useMemo(() => {
    if (!selectedCharacter) return [];
    const sceneNums = characterStats.get(selectedCharacter)?.scenes ?? [];
    return SCENE_OVERVIEWS.filter((s) => sceneNums.includes(s.sceneNumber));
  }, [characterStats, selectedCharacter]);

  const filteredDialogues = useMemo(() => {
    if (!selectedCharacter) return [];
    const query = searchQuery.trim().toLowerCase();

    return dialogues.filter((item) => {
      if (item.characterName !== selectedCharacter) return false;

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
  }, [dialogues, searchQuery, selectedCharacter, selectedScene]);

  function selectCharacterAndScroll(
    character: CharacterName,
    sceneFilter: string = "all"
  ) {
    setSelectedCharacter(character);
    setSelectedScene(sceneFilter);
    setSearchQuery("");
    setTimeout(() => {
      dialogueSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  }

  async function refreshDialogues() {
    try {
      const res = await fetch("/api/dialogues", { cache: "no-store" });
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
    <div className="space-y-10">
      {/* =================================================================== */}
      {/* BAGIAN 1: INFORMASI GAME & PANDUAN REKAMAN                         */}
      {/* =================================================================== */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="grid md:grid-cols-5">
          <div className="relative min-h-[220px] md:col-span-2">
            <Image
              src={GAME_INFO.heroImage}
              alt="Suasana Ruang Kelas Game Edukasi Antara Kita"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-950">
                <Sparkles className="h-3 w-3" />
                Game Edukasi Anti-Bullying
              </span>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight">
                {GAME_INFO.title}
              </h1>
              <p className="text-xs text-slate-200">{GAME_INFO.genre}</p>
            </div>
          </div>

          <div className="space-y-4 p-5 sm:p-6 md:col-span-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <Badge variant="secondary">{GAME_INFO.targetAudience}</Badge>
                <span>•</span>
                <span>{dialogues.length} Total Baris Dialog (Scene 0–8)</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {GAME_INFO.synopsis}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {GAME_INFO.castingGoal}
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
              <p className="text-xs font-semibold text-slate-800">
                Alur Ikut Mengisi Suara (3 Langkah Mudah):
              </p>
              <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-xs text-slate-600">
                <li>
                  Kenali <strong>Player &amp; Karakter Tokoh</strong> di bawah,
                  lalu lihat gambaran <strong>Alur Scene</strong> supaya paham
                  suasana ceritanya.
                </li>
                <li>
                  <strong>Klik salah satu kartu Karakter</strong> yang cocok
                  dengan suaramu untuk membuka daftar dialognya.
                </li>
                <li>
                  {GAME_INFO.recordingTips[2]}
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAGIAN 2: TAMPILAN PLAYER & KARAKTER TOKOH BESERTA FOTO             */}
      {/* =================================================================== */}
      <section className="space-y-5">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <UserCheck className="h-5 w-5 text-slate-700" />
            Kenali Player &amp; Karakter Tokoh
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Klik karakter yang ingin kamu isi suaranya. Daftar dialog akan
            langsung muncul di bagian bawah sesuai karakter yang kamu pilih.
          </p>
        </div>

        {/* Highlight Player (Dito) */}
        {(() => {
          const stats = characterStats.get(playerProfile.name);
          const isSelected = selectedCharacter === playerProfile.name;

          return (
            <div
              role="button"
              tabIndex={0}
              onClick={() => selectCharacterAndScroll(playerProfile.name)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectCharacterAndScroll(playerProfile.name);
                }
              }}
              className={`group cursor-pointer overflow-hidden rounded-2xl border bg-white transition hover:shadow-md ${
                isSelected
                  ? "border-slate-900 ring-2 ring-slate-900/15"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="grid sm:grid-cols-4">
                <div className="relative h-64 bg-slate-100 sm:h-auto sm:min-h-[220px]">
                  {playerProfile.imagePath && (
                    <Image
                      src={playerProfile.imagePath}
                      alt={playerProfile.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs">
                    Player / Tokoh Utama
                  </span>
                </div>

                <div className="flex flex-col justify-between space-y-3 p-5 sm:col-span-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {playerProfile.name}
                        </h3>
                        <p className="text-xs font-medium text-amber-700">
                          {playerProfile.roleLabel}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <Badge variant="secondary">
                          {stats?.lineCount ?? 0} Dialog
                        </Badge>
                        <Badge
                          variant={
                            (stats?.submissionCount ?? 0) > 0
                              ? "success"
                              : "default"
                          }
                        >
                          {stats?.submissionCount ?? 0} Audio Masuk
                        </Badge>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-700">
                      {playerProfile.shortBio}
                    </p>
                    <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                      <strong>Karakteristik suara yang dicari:</strong>{" "}
                      {playerProfile.voiceProfile}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-medium text-slate-500">
                      Nuansa: {playerProfile.toneBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white group-hover:bg-slate-800">
                      {isSelected
                        ? "Sedang Dipilih — Lihat Dialog di Bawah"
                        : "Pilih Dito & Lihat Dialog"}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Grid Karakter Pendukung & Narator */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherProfiles.map((profile) => {
            const stats = characterStats.get(profile.name);
            const isSelected = selectedCharacter === profile.name;

            return (
              <div
                key={profile.name}
                role="button"
                tabIndex={0}
                onClick={() => selectCharacterAndScroll(profile.name)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectCharacterAndScroll(profile.name);
                  }
                }}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition hover:shadow-md ${
                  isSelected
                    ? "border-slate-900 ring-2 ring-slate-900/15"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="relative h-52 bg-slate-100">
                  {profile.imagePath ? (
                    <Image
                      src={profile.imagePath}
                      alt={profile.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-slate-900 text-white">
                      <Image
                        src={GAME_INFO.heroImage}
                        alt="Narator Antara Kita"
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover opacity-35"
                      />
                      <div className="relative z-10 flex flex-col items-center gap-2 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur-xs">
                          <Mic className="h-7 w-7 text-amber-300" />
                        </div>
                        <span className="text-xs font-medium text-slate-100">
                          Pembawa Cerita (Voice Over)
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="absolute right-2.5 top-2.5 flex gap-1">
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-800 shadow-xs">
                      {stats?.lineCount ?? 0} Dialog
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          {profile.name}
                        </h3>
                        <p className="text-xs font-medium text-amber-700">
                          {profile.roleLabel}
                        </p>
                      </div>
                      <Badge
                        variant={
                          (stats?.submissionCount ?? 0) > 0
                            ? "success"
                            : "secondary"
                        }
                      >
                        {stats?.submissionCount ?? 0} Audio
                      </Badge>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-600">
                      {profile.shortBio}
                    </p>
                    <p className="rounded-lg bg-slate-50 p-2 text-[11px] leading-relaxed text-slate-600">
                      <strong>Suara:</strong> {profile.voiceProfile}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <span className="text-[11px] text-slate-500">
                      {profile.toneBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:underline">
                      {isSelected ? "Terpilih" : "Lihat Dialog"}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAGIAN 3: PENJELASAN SETIAP SCENE BESERTA FOTO ADEGAN               */}
      {/* =================================================================== */}
      <section className="space-y-5">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Clapperboard className="h-5 w-5 text-slate-700" />
            Penjelasan Tiap Scene (Alur Cerita Game)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pahami suasana dan kejadian di setiap scene. Kamu juga bisa klik
            nama karakter di dalam kartu scene untuk langsung membuka dialog
            karakter pada scene tersebut.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCENE_OVERVIEWS.map((scene) => {
            const sceneCharacters =
              charactersByScene.get(scene.sceneNumber) ?? [];
            const isHighlighted =
              selectedCharacter !== null &&
              sceneCharacters.includes(selectedCharacter);

            return (
              <div
                key={scene.sceneNumber}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition ${
                  isHighlighted
                    ? "border-amber-400 ring-1 ring-amber-300"
                    : "border-slate-200"
                }`}
              >
                <div className="relative h-40 bg-slate-100">
                  <Image
                    src={scene.imagePath}
                    alt={`Scene ${scene.sceneNumber} - ${scene.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-white">
                    <div>
                      <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs">
                        Scene {scene.sceneNumber}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold">
                        {scene.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-medium text-slate-500">
                      {scene.location} • {scene.timeOfDay}
                    </p>
                    <p className="text-xs font-semibold text-slate-800">
                      {scene.summary}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600">
                      {scene.whatHappens}
                    </p>
                  </div>

                  {sceneCharacters.length > 0 && (
                    <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                      <p className="text-[11px] font-medium text-slate-500">
                        Karakter di scene ini (klik untuk isi suara):
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {sceneCharacters.map((charName) => {
                          const active =
                            selectedCharacter === charName &&
                            selectedScene === String(scene.sceneNumber);

                          return (
                            <button
                              key={charName}
                              type="button"
                              onClick={() =>
                                selectCharacterAndScroll(
                                  charName,
                                  String(scene.sceneNumber)
                                )
                              }
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                                active
                                  ? "bg-slate-900 text-white"
                                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                              }`}
                            >
                              {charName}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAGIAN 4: DAFTAR DIALOG (BARU MUNCUL SETELAH KLIK KARAKTER)         */}
      {/* =================================================================== */}
      <section
        ref={dialogueSectionRef}
        id="daftar-dialog"
        className="scroll-mt-6 space-y-4"
      >
        {!activeProfile ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
            <h2 className="mt-2 text-base font-semibold text-slate-900">
              Pilih Karakter Terlebih Dahulu
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
              Klik salah satu foto karakter di bagian{" "}
              <strong>Kenali Player &amp; Karakter Tokoh</strong> di atas (atau
              klik karakter pada kartu scene) untuk memunculkan daftar
              dialognya di sini.
            </p>
          </div>
        ) : (
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            {/* Header Karakter Terpilih */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  {activeProfile.imagePath ? (
                    <Image
                      src={activeProfile.imagePath}
                      alt={activeProfile.name}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-900 text-amber-300">
                      <Mic className="h-6 w-6" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900">
                      Dialog Karakter: {activeProfile.name}
                    </h2>
                    <Badge variant="secondary">{activeProfile.roleLabel}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {activeProfile.voiceProfile}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedCharacter(null);
                  setSelectedScene("all");
                  setSearchQuery("");
                }}
              >
                <X className="h-3.5 w-3.5" />
                Tutup / Ganti Karakter
              </Button>
            </div>

            {/* Filter Scene Khusus Karakter Terpilih + Search */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedScene("all")}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    selectedScene === "all"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Semua Scene {activeProfile.name} (
                  {characterStats.get(activeProfile.name)?.lineCount ?? 0})
                </button>

                {availableScenesForCharacter.map((scene) => {
                  const active = selectedScene === String(scene.sceneNumber);
                  return (
                    <button
                      key={scene.sceneNumber}
                      type="button"
                      onClick={() =>
                        setSelectedScene(String(scene.sceneNumber))
                      }
                      className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                        active
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      Scene {scene.sceneNumber}: {scene.title}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="w-full sm:max-w-xs">
                  <Input
                    type="search"
                    placeholder={`Cari dialog ${activeProfile.name}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <span className="text-xs text-slate-500">
                  Menampilkan {filteredDialogues.length} baris dialog
                </span>
              </div>
            </div>

            {/* Daftar Baris Dialog */}
            {filteredDialogues.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
                Tidak ada dialog {activeProfile.name} yang cocok dengan filter
                pencarian ini.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredDialogues.map((dialogue) => (
                  <DialogueCard
                    key={dialogue.id}
                    dialogue={dialogue}
                    previewOnly={isPreviewMode}
                    onSubmissionSuccess={refreshDialogues}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
