"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import {
  ChevronRight,
  Clapperboard,
  Mic,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { AuditionRulesSection } from "@/components/catalog/AuditionRulesSection";
import { Badge } from "@/components/ui/badge";
import {
  CHARACTER_PROFILES,
  GAME_INFO,
} from "@/data/game-overview";
import type { PublicDialogueWithSubmissions } from "@/types";

interface HomePortalClientProps {
  dialogues: PublicDialogueWithSubmissions[];
}

export function HomePortalClient({ dialogues }: HomePortalClientProps) {
  const characterStats = useMemo(() => {
    const stats = new Map<
      string,
      { lineCount: number; submissionCount: number }
    >();

    for (const item of dialogues) {
      const entry = stats.get(item.characterName) ?? {
        lineCount: 0,
        submissionCount: 0,
      };
      entry.lineCount += 1;
      entry.submissionCount += item.submissions.length;
      stats.set(item.characterName, entry);
    }

    return stats;
  }, [dialogues]);

  const playerProfile = CHARACTER_PROFILES.find((c) => c.isPlayer)!;
  const otherProfiles = CHARACTER_PROFILES.filter((c) => !c.isPlayer);
  const playerStats = characterStats.get(playerProfile.name);

  return (
    <div className="space-y-9">
      {/* ================================================================= */}
      {/* HERO BANNER — INFORMASI GAME ANTARA KITA                          */}
      {/* ================================================================= */}
      <section className="game-card-frame bg-notebook-grid animate-fade-up relative overflow-hidden rounded-2xl border-2 border-[#2e433b] bg-[#131d1a]/95 backdrop-blur-md">
        <div className="bg-ornament-strip h-1.5 w-full" />

        {/* Aksen siku emas ala bingkai buku catatan game */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 rounded-br border-b-2 border-r-2 border-[#d98c3d]/40"
        />

        <div className="grid md:grid-cols-12">
          <div className="relative min-h-[220px] overflow-hidden md:col-span-5">
            <Image
              src={GAME_INFO.heroImage}
              alt="Suasana Ruang Kelas Game Edukasi Antara Kita"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a100e] via-[#0a100e]/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 space-y-2">
              <div className="relative h-20 w-36 sm:h-24 sm:w-44">
                <Image
                  src="/images/logo-antara-kita.png"
                  alt="Logo Antara Kita"
                  fill
                  priority
                  sizes="176px"
                  className="object-contain object-left drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d98c3d]/60 bg-[#d98c3d]/20 px-3 py-0.5 text-[11px] font-semibold text-[#f3c485] backdrop-blur-xs">
                  <Sparkles className="h-3 w-3" />
                  Game Edukasi Anti-Bullying
                </span>
                <span className="text-xs text-[#c7d3cd]">{GAME_INFO.genre}</span>
              </div>
              <h1 className="sr-only">{GAME_INFO.title}</h1>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-4 p-5 sm:p-6 md:col-span-7">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9cb0a6]">
                <Badge>{GAME_INFO.targetAudience}</Badge>
                <span>•</span>
                <span>{dialogues.length} Total Baris Dialog (Scene 0–8)</span>
              </div>

              <p className="text-sm leading-relaxed text-[#e7e1d3]">
                {GAME_INFO.synopsis}
              </p>
              <p className="text-xs leading-relaxed text-[#9cb0a6]">
                {GAME_INFO.castingGoal}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#283c35] bg-[#0b1210]/90 p-3.5">
              <div className="space-y-1 text-xs text-[#c7d3cd]">
                <p className="font-semibold text-[#f3c485]">
                  Cara Ikut Voice Over:
                </p>
                <p>
                  1. Pilih karakter di bawah → 2. Filter scene → 3. Rekam /
                  Upload suara.
                </p>
              </div>
              <Link
                href="/scenes"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#d98c3d]/55 bg-[#d98c3d]/15 px-3.5 py-2 text-xs font-semibold text-[#f3c485] transition hover:bg-[#d98c3d] hover:text-[#0a100e]"
              >
                <Clapperboard className="h-3.5 w-3.5" />
                Lihat Penjelasan Scene (0–8)
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AuditionRulesSection />

      {/* ================================================================= */}
      {/* PILIH PLAYER & KARAKTER TOKOH (KLIK -> PINDAH HALAMAN DIALOG)     */}
      {/* ================================================================= */}
      <section
        className="animate-fade-up space-y-5"
        style={{ animationDelay: "90ms" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#faf6ed]">
              <UserCheck className="h-5 w-5 text-[#d98c3d]" />
              Pilih Player &amp; Karakter Tokoh
            </h2>
            <p className="mt-1 text-sm text-[#9cb0a6]">
              Klik salah satu kartu tokoh di bawah untuk masuk ke halaman
              dialog dan mengirim rekaman suaramu.
            </p>
          </div>
        </div>

        {/* Spotlight Player (Dito) */}
        <Link
          href={`/karakter/${playerProfile.slug}`}
          className="game-card-frame bg-notebook-grid group relative block overflow-hidden rounded-2xl border-2 border-[#3b729f]/55 bg-[#131d1a]/95 transition-all duration-300 hover:-translate-y-1 hover:border-[#3b729f] hover:shadow-[0_16px_38px_-10px_rgba(59,114,159,0.45)]"
        >
          <div
            className="h-1.5 w-full"
            style={{ backgroundColor: playerProfile.accentColor }}
          />
          <div className="grid sm:grid-cols-12">
            <div className="relative h-64 overflow-hidden bg-[#172329] sm:col-span-4 sm:h-auto sm:min-h-[220px]">
              {/* Spotlight radial di belakang portrait karakter */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${playerProfile.accentColor}40, transparent 70%)`,
                }}
              />
              {playerProfile.imagePath && (
                <Image
                  src={playerProfile.imagePath}
                  alt={playerProfile.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a100e]/80 via-transparent to-transparent" />
              <span
                className="absolute left-3 top-3 rounded-lg border border-white/20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md"
                style={{ backgroundColor: playerProfile.accentColor }}
              >
                Player • Tokoh Utama
              </span>
            </div>

            <div className="flex flex-col justify-between space-y-3 p-5 sm:col-span-8">
              <div className="space-y-2">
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
                      {playerStats?.lineCount ?? 0} Dialog
                    </Badge>
                    <Badge
                      variant={
                        (playerStats?.submissionCount ?? 0) > 0
                          ? "success"
                          : "default"
                      }
                    >
                      {playerStats?.submissionCount ?? 0} Audio Masuk
                    </Badge>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#d7dfd9]">
                  {playerProfile.shortBio}
                </p>
                <p className="rounded-xl border border-[#263932] bg-[#0b1210]/90 px-3.5 py-2.5 text-xs text-[#b8c4be]">
                  <strong className="text-[#f3c485]">
                    Karakteristik suara:
                  </strong>{" "}
                  {playerProfile.voiceProfile}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#24362f] pt-3">
                <span className="text-xs font-medium text-[#8ea399]">
                  Nuansa: {playerProfile.toneBadge}
                </span>
                <span
                  className="inline-flex items-center gap-1 rounded-xl px-4 py-1.5 text-xs font-bold text-white shadow transition group-hover:brightness-110"
                  style={{ backgroundColor: playerProfile.accentColor }}
                >
                  Buka Dialog Dito
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* Grid 6 Karakter Pendukung & Narator */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {otherProfiles.map((profile, idx) => {
            const stats = characterStats.get(profile.name);

            return (
              <Link
                key={profile.name}
                href={`/karakter/${profile.slug}`}
                style={{ animationDelay: `${120 + idx * 50}ms` }}
                className="game-card-frame bg-notebook-grid animate-fade-up group flex flex-col overflow-hidden rounded-2xl border-2 border-[#2a3e37] bg-[#131d1a]/95 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d98c3d]/70"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: profile.accentColor }}
                />

                <div className="relative h-52 overflow-hidden bg-[#182420]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${profile.accentColor}38, transparent 72%)`,
                    }}
                  />

                  {profile.imagePath ? (
                    <Image
                      src={profile.imagePath}
                      alt={profile.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b1210] text-white">
                      <Image
                        src={GAME_INFO.heroImage}
                        alt="Narator Antara Kita"
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover opacity-35 transition duration-500 group-hover:scale-105"
                      />
                      <div className="relative z-10 flex flex-col items-center gap-2 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#d98c3d]/55 bg-[#131d1a]/85 shadow-lg backdrop-blur-xs">
                          <Mic className="h-7 w-7 text-[#f3c485]" />
                        </div>
                        <span className="text-xs font-semibold text-[#faf6ed]">
                          Pembawa Cerita (Voice Over)
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#131d1a] via-transparent to-transparent opacity-75" />

                  <span
                    className="absolute left-3 top-3 rounded-lg border border-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-md"
                    style={{ backgroundColor: profile.accentColor }}
                  >
                    {profile.name}
                  </span>

                  <span className="absolute right-2.5 top-3 rounded-full border border-[#2c4039] bg-[#0a100e]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#f3eedd] backdrop-blur-xs">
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
                    <p className="rounded-xl border border-[#24362f] bg-[#0b1210]/85 p-2.5 text-[11px] leading-relaxed text-[#9cb0a6]">
                      <strong className="text-[#e3ddd0]">Suara:</strong>{" "}
                      {profile.voiceProfile}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#24362f] pt-2.5">
                    <span className="text-[11px] text-[#8ea399]">
                      {profile.toneBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#f3c485] group-hover:underline">
                      Isi Suara
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
