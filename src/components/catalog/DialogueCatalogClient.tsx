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
    <div className="space-y-12">
      {/* =================================================================== */}
      {/* BAGIAN 1: INFORMASI GAME & PANDUAN REKAMAN                         */}
      {/* =================================================================== */}
      <section className="animate-fade-up overflow-hidden rounded-2xl border-2 border-[#2a3c35] bg-[#141e1b]/90 shadow-2xl shadow-black/40 backdrop-blur-md">
        <div className="grid md:grid-cols-5">
          <div className="relative min-h-[240px] overflow-hidden md:col-span-2">
            <Image
              src={GAME_INFO.heroImage}
              alt="Suasana Ruang Kelas Game Edukasi Antara Kita"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412] via-[#0d1412]/45 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d98c3d]/50 bg-[#d98c3d]/20 px-3 py-0.5 text-[11px] font-semibold text-[#f3c485] backdrop-blur-xs">
                <Sparkles className="h-3 w-3" />
                Game Edukasi Anti-Bullying
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#faf6ed] drop-shadow">
                {GAME_INFO.title}
              </h1>
              <p className="text-xs text-[#c7d3cd]">{GAME_INFO.genre}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4 p-5 sm:p-6 md:col-span-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9cb0a6]">
                <Badge>{GAME_INFO.targetAudience}</Badge>
                <span>•</span>
                <span>{dialogues.length} Total Baris Dialog (Scene 0–8)</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#e3ddd0]">
                {GAME_INFO.synopsis}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#9cb0a6]">
                {GAME_INFO.castingGoal}
              </p>
            </div>

            <div className="rounded-xl border border-[#2a3c35] bg-[#0f1715]/90 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#f3c485]">
                Alur Ikut Mengisi Suara (3 Langkah Mudah)
              </p>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#c7d3cd]">
                <li>
                  Kenali <strong className="text-[#faf6ed]">Player &amp; Karakter Tokoh</strong> di bawah,
                  lalu lihat gambaran <strong className="text-[#faf6ed]">Alur Scene</strong> supaya paham
                  suasana ceritanya.
                </li>
                <li>
                  <strong className="text-[#faf6ed]">Klik salah satu kartu Karakter</strong> yang cocok
                  dengan suaramu untuk membuka daftar dialognya.
                </li>
                <li>{GAME_INFO.recordingTips[2]}</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAGIAN 2: TAMPILAN PLAYER & KARAKTER TOKOH BESERTA FOTO             */}
      {/* =================================================================== */}
      <section
        className="animate-fade-up space-y-5"
        style={{ animationDelay: "100ms" }}
      >
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold text-[#faf6ed]">
            <UserCheck className="h-5 w-5 text-[#d98c3d]" />
            Kenali Player &amp; Karakter Tokoh
          </h2>
          <p className="mt-1 text-sm text-[#9cb0a6]">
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
              style={{
                borderColor: isSelected ? playerProfile.accentColor : undefined,
                boxShadow: isSelected
                  ? `0 0 28px -6px ${playerProfile.accentColor}66`
                  : undefined,
              }}
              className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-[#2a3c35] bg-[#141e1b]/95 transition-all duration-300 hover:-translate-y-1 hover:border-[#3b729f] hover:shadow-[0_14px_34px_-10px_rgba(59,114,159,0.35)]"
            >
              <div className="grid sm:grid-cols-4">
                <div className="relative h-64 overflow-hidden bg-[#1a2622] sm:h-auto sm:min-h-[230px]">
                  {playerProfile.imagePath && (
                    <Image
                      src={playerProfile.imagePath}
                      alt={playerProfile.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/70 via-transparent to-transparent" />
                  <span
                    className="absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md"
                    style={{ backgroundColor: playerProfile.accentColor }}
                  >
                    Player / Tokoh Utama
                  </span>
                </div>

                <div className="flex flex-col justify-between space-y-3 p-5 sm:col-span-3">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-[#faf6ed]">
                          {playerProfile.name}
                        </h3>
                        <p className="text-xs font-medium text-[#7eb3de]">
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

                    <p className="text-sm leading-relaxed text-[#d7dfd9]">
                      {playerProfile.shortBio}
                    </p>
                    <p className="rounded-xl border border-[#253630] bg-[#0f1715]/90 px-3.5 py-2.5 text-xs text-[#b8c4be]">
                      <strong className="text-[#f3c485]">
                        Karakteristik suara yang dicari:
                      </strong>{" "}
                      {playerProfile.voiceProfile}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-medium text-[#8ea399]">
                      Nuansa: {playerProfile.toneBadge}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition group-hover:brightness-110"
                      style={{ backgroundColor: playerProfile.accentColor }}
                    >
                      {isSelected
                        ? "Sedang Dipilih — Lihat Dialog di Bawah"
                        : "Pilih Dito & Lihat Dialog"}
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Grid Karakter Pendukung & Narator */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherProfiles.map((profile, idx) => {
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
                style={{
                  animationDelay: `${120 + idx * 55}ms`,
                  borderColor: isSelected ? profile.accentColor : undefined,
                  boxShadow: isSelected
                    ? `0 0 24px -6px ${profile.accentColor}70`
                    : undefined,
                }}
                className="animate-fade-up group flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 border-[#2a3c35] bg-[#141e1b]/95 transition-all duration-300 hover:-translate-y-1 hover:border-[#d98c3d]/60 hover:shadow-xl hover:shadow-black/40"
              >
                <div className="relative h-52 overflow-hidden bg-[#1a2622]">
                  {profile.imagePath ? (
                    <Image
                      src={profile.imagePath}
                      alt={profile.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0f1715] text-white">
                      <Image
                        src={GAME_INFO.heroImage}
                        alt="Narator Antara Kita"
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover opacity-35 transition duration-500 group-hover:scale-105"
                      />
                      <div className="relative z-10 flex flex-col items-center gap-2 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#d98c3d]/40 bg-[#141e1b]/80 shadow-lg backdrop-blur-xs">
                          <Mic className="h-7 w-7 text-[#f3c485]" />
                        </div>
                        <span className="text-xs font-medium text-[#f3eedd]">
                          Pembawa Cerita (Voice Over)
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#141e1b] via-transparent to-transparent opacity-70" />

                  <span
                    className="absolute left-3 top-3 rounded-lg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow"
                    style={{ backgroundColor: profile.accentColor }}
                  >
                    {profile.name}
                  </span>

                  <span className="absolute right-2.5 top-3 rounded-full border border-[#2c4039] bg-[#0d1412]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#f3eedd] backdrop-blur-xs">
                    {stats?.lineCount ?? 0} Dialog
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-[#faf6ed]">
                          {profile.name}
                        </h3>
                        <p className="text-xs font-medium text-[#f3c485]">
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

                    <p className="text-xs leading-relaxed text-[#c7d3cd]">
                      {profile.shortBio}
                    </p>
                    <p className="rounded-xl border border-[#253630] bg-[#0f1715]/85 p-2.5 text-[11px] leading-relaxed text-[#9cb0a6]">
                      <strong className="text-[#e3ddd0]">Suara:</strong>{" "}
                      {profile.voiceProfile}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#23332d] pt-2.5">
                    <span className="text-[11px] text-[#8ea399]">
                      {profile.toneBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#f3c485] group-hover:underline">
                      {isSelected ? "Terpilih" : "Lihat Dialog"}
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
      <section
        className="animate-fade-up space-y-5"
        style={{ animationDelay: "180ms" }}
      >
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold text-[#faf6ed]">
            <Clapperboard className="h-5 w-5 text-[#d98c3d]" />
            Penjelasan Tiap Scene (Alur Cerita Game)
          </h2>
          <p className="mt-1 text-sm text-[#9cb0a6]">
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
                className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-[#141e1b]/90 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/35 ${
                  isHighlighted
                    ? "border-[#d98c3d] shadow-[0_0_24px_-8px_rgba(217,140,61,0.5)]"
                    : "border-[#283a34] hover:border-[#3c554c]"
                }`}
              >
                <div className="relative h-40 overflow-hidden bg-[#0f1715]">
                  <Image
                    src={scene.imagePath}
                    alt={`Scene ${scene.sceneNumber} - ${scene.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412] via-[#0d1412]/25 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-[#faf6ed]">
                    <div>
                      <span className="rounded-md border border-[#d98c3d]/40 bg-[#0d1412]/80 px-2 py-0.5 text-[10px] font-semibold text-[#f3c485] backdrop-blur-xs">
                        Scene {scene.sceneNumber}
                      </span>
                      <h3 className="mt-1 text-sm font-bold">{scene.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                  <div className="space-y-1.5">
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
                    <div className="space-y-1.5 border-t border-[#23332d] pt-2.5">
                      <p className="text-[11px] font-medium text-[#8ea399]">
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
                              className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                                active
                                  ? "bg-[#d98c3d] font-semibold text-[#0d1412]"
                                  : "border border-[#2e433c] bg-[#0f1715] text-[#d7dfd9] hover:border-[#d98c3d]/60 hover:text-[#f3c485]"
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
        className="scroll-mt-20 space-y-4"
      >
        {!activeProfile ? (
          <div className="rounded-2xl border-2 border-dashed border-[#2d413a] bg-[#141e1b]/70 p-8 text-center backdrop-blur-xs">
            <BookOpen className="mx-auto h-8 w-8 text-[#d98c3d]/80" />
            <h2 className="mt-2.5 text-base font-bold text-[#faf6ed]">
              Pilih Karakter Terlebih Dahulu
            </h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-[#9cb0a6]">
              Klik salah satu foto karakter di bagian{" "}
              <strong className="text-[#f3c485]">
                Kenali Player &amp; Karakter Tokoh
              </strong>{" "}
              di atas (atau klik nama karakter pada kartu scene) untuk
              memunculkan daftar dialognya di sini.
            </p>
          </div>
        ) : (
          <div
            key={activeProfile.name}
            className="animate-dialogue-reveal space-y-5 rounded-2xl border-2 border-[#d98c3d]/50 bg-[#141e1b]/95 p-5 shadow-2xl shadow-black/50 backdrop-blur-md"
          >
            {/* Header Karakter Terpilih */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#253630] pb-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-[#1a2622]"
                  style={{ borderColor: activeProfile.accentColor }}
                >
                  {activeProfile.imagePath ? (
                    <Image
                      src={activeProfile.imagePath}
                      alt={activeProfile.name}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0f1715] text-[#f3c485]">
                      <Mic className="h-6 w-6" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-bold text-[#faf6ed]">
                      Dialog Karakter: {activeProfile.name}
                    </h2>
                    <Badge>{activeProfile.roleLabel}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-[#b8c4be]">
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
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                    selectedScene === "all"
                      ? "bg-[#d98c3d] font-semibold text-[#0d1412]"
                      : "border border-[#2c4039] bg-[#0f1715] text-[#c7d3cd] hover:border-[#d98c3d]/60"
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
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                        active
                          ? "bg-[#d98c3d] font-semibold text-[#0d1412]"
                          : "border border-[#2c4039] bg-[#0f1715] text-[#c7d3cd] hover:border-[#d98c3d]/60"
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
                <span className="text-xs text-[#9cb0a6]">
                  Menampilkan {filteredDialogues.length} baris dialog
                </span>
              </div>
            </div>

            {/* Daftar Baris Dialog */}
            {filteredDialogues.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#2c4039] bg-[#0f1715]/80 p-6 text-center text-sm text-[#9cb0a6]">
                Tidak ada dialog {activeProfile.name} yang cocok dengan filter
                pencarian ini.
              </div>
            ) : (
              <div className="space-y-4 pt-1">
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
