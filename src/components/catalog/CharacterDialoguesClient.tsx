"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clapperboard,
  Lock,
  Mic,
  ShieldCheck,
  Sparkles,
  VolumeX,
} from "lucide-react";
import { DialogueCard } from "@/components/catalog/DialogueCard";
import { TALENT_STORAGE_KEY } from "@/components/submission/TalentIdentityForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

  // State verifikasi talent (Nomor HP & Gmail)
  const [checkPhone, setCheckPhone] = useState("");
  const [checkEmail, setCheckEmail] = useState("");
  const [checkingVerify, setCheckingVerify] = useState(false);
  const [verifyState, setVerifyState] = useState<{
    checked: boolean;
    found: boolean;
    verified: boolean;
    displayName?: string;
    error?: string;
  }>({ checked: false, found: false, verified: false });

  async function runVerificationCheck(phone: string, email: string) {
    if (!phone.trim() || !email.trim()) return;
    setCheckingVerify(true);
    try {
      const res = await fetch("/api/talents/verify-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: phone, email }),
      });
      const data = (await res.json()) as {
        found?: boolean;
        verified?: boolean;
        displayName?: string;
        error?: string;
      };
      if (!res.ok) {
        setVerifyState({
          checked: true,
          found: false,
          verified: false,
          error: data.error,
        });
        return;
      }
      setVerifyState({
        checked: true,
        found: Boolean(data.found),
        verified: Boolean(data.verified),
        displayName: data.displayName,
      });
    } catch {
      setVerifyState({
        checked: true,
        found: false,
        verified: false,
        error: "Gagal mengecek status verifikasi.",
      });
    } finally {
      setCheckingVerify(false);
    }
  }

  useEffect(() => {
    try {
      const raw = localStorage.getItem(TALENT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        phoneNumber?: string;
        email?: string;
      };
      if (parsed.phoneNumber && parsed.email) {
        setCheckPhone(parsed.phoneNumber);
        setCheckEmail(parsed.email);
        void runVerificationCheck(parsed.phoneNumber, parsed.email);
      }
    } catch {
      // Abaikan jika localStorage kosong/rusak
    }
  }, []);

  const auditionSamples = useMemo(
    () => dialogues.filter((item) => item.isAuditionSample),
    [dialogues]
  );

  const fullDialogues = useMemo(
    () => dialogues.filter((item) => !item.isAuditionSample),
    [dialogues]
  );

  const availableScenes = useMemo(() => {
    const counts = new Map<number, number>();
    for (const item of fullDialogues) {
      counts.set(item.sceneNumber, (counts.get(item.sceneNumber) ?? 0) + 1);
    }

    return SCENE_OVERVIEWS.filter((s) => counts.has(s.sceneNumber)).map(
      (scene) => ({
        ...scene,
        lineCount: counts.get(scene.sceneNumber) ?? 0,
      })
    );
  }, [fullDialogues]);

  const totalSubmissions = useMemo(
    () => dialogues.reduce((sum, item) => sum + item.submissions.length, 0),
    [dialogues]
  );

  const filteredFullDialogues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return fullDialogues.filter((item) => {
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
  }, [fullDialogues, searchQuery, selectedScene]);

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
      if (checkPhone && checkEmail) {
        await runVerificationCheck(checkPhone, checkEmail);
      }
    } finally {
      router.refresh();
    }
  }

  function handleCheckForm(e: React.FormEvent) {
    e.preventDefault();
    try {
      const raw = localStorage.getItem(TALENT_STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      localStorage.setItem(
        TALENT_STORAGE_KEY,
        JSON.stringify({
          ...parsed,
          phoneNumber: checkPhone,
          email: checkEmail,
        })
      );
    } catch {
      // Abaikan
    }
    void runVerificationCheck(checkPhone, checkEmail);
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
                    ? {
                        backgroundColor: item.accentColor,
                        borderColor: item.accentColor,
                      }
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
                <strong className="text-[#f3c485]">
                  Arahan Karakter Suara:
                </strong>{" "}
                {profile.voiceProfile}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8ea399]">
              <span className="inline-flex items-center gap-1.5 text-[#c7d3cd]">
                <VolumeX className="h-3.5 w-3.5 text-[#d98c3d]" />
                Wajib noiseless &amp; beri jeda 0,5 detik • Batas 5 Januari
              </span>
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

      {/* ================================================================= */}
      {/* HIGHLIGHT TAHAP 1: 2 DIALOG CONTOH AUDISI WAJIB                   */}
      {/* ================================================================= */}
      <section className="game-card-frame bg-notebook-grid animate-fade-up space-y-4 rounded-2xl border-2 border-[#d98c3d]/70 bg-[#141f1c]/95 p-5 shadow-[0_0_32px_-12px_rgba(217,140,61,0.4)]">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#2a3c35] pb-3.5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d98c3d] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0a100e]">
              <Sparkles className="h-3 w-3" />
              Tahap 1 • Audisi Awal ({auditionSamples.length} Contoh Dialog)
            </span>
            <h2 className="mt-2 text-lg font-bold text-[#faf6ed]">
              Kirim 2 Contoh Suara {profile.name} Ini Dulu
            </h2>
            <p className="mt-0.5 text-xs text-[#c7d3cd]">
              Pendaftar boleh mengikuti audisi untuk{" "}
              <strong>1 tokoh karakter saja</strong>. Cukup kirim{" "}
              <strong>2 dialog contoh</strong> di bawah ini—jika Nomor HP
              &amp; Gmail kamu lolos verifikasi Admin, seluruh dialog penuh akan
              terbuka.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {auditionSamples.map((dialogue) => (
            <DialogueCard
              key={dialogue.id}
              dialogue={dialogue}
              previewOnly={isPreviewMode}
              onSubmissionSuccess={refreshCharacterDialogues}
            />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* CEK STATUS VERIFIKASI ADMIN (NOMOR HP & GMAIL)                    */}
      {/* ================================================================= */}
      <section className="game-card-frame bg-notebook-grid rounded-2xl border border-[#2a3e37] bg-[#131d1a]/95 p-4 sm:p-5">
        {verifyState.verified ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
              <div>
                <p className="font-bold text-emerald-300">
                  Akun Terverifikasi (Lolos Audisi) — Hai{" "}
                  {verifyState.displayName}!
                </p>
                <p className="text-emerald-200/90">
                  Nomor HP &amp; Gmail kamu sudah lolos. Kamu boleh lanjut
                  mengisi dialog penuh karakter ini maupun karakter lainnya.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#d98c3d]" />
                <h3 className="text-sm font-bold text-[#faf6ed]">
                  Sudah Kirim Audisi? Cek Status Verifikasi (Lolos)
                </h3>
              </div>
              {verifyState.checked && !verifyState.error && (
                <Badge variant={verifyState.found ? "warning" : "secondary"}>
                  {verifyState.found
                    ? `Menunggu verifikasi Admin (${verifyState.displayName})`
                    : "Data audisi belum ditemukan"}
                </Badge>
              )}
            </div>

            <form
              onSubmit={handleCheckForm}
              className="grid gap-2.5 sm:grid-cols-12"
            >
              <div className="sm:col-span-4">
                <Input
                  type="tel"
                  required
                  placeholder="Nomor HP (08xxxxxxxxxx)"
                  value={checkPhone}
                  onChange={(e) => setCheckPhone(e.target.value)}
                />
              </div>
              <div className="sm:col-span-5">
                <Input
                  type="email"
                  required
                  placeholder="Alamat Gmail (nama@gmail.com)"
                  value={checkEmail}
                  onChange={(e) => setCheckEmail(e.target.value)}
                />
              </div>
              <div className="sm:col-span-3">
                <Button
                  type="submit"
                  variant="outline"
                  className="w-full"
                  disabled={checkingVerify}
                >
                  {checkingVerify ? "Mengecek..." : "Cek Status Lolos"}
                </Button>
              </div>
            </form>

            {verifyState.error && (
              <p className="text-xs text-red-300">{verifyState.error}</p>
            )}
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* TAHAP 2: DIALOG PENUH KARAKTER (TERBUKA SETELAH VERIFIKASI)       */}
      {/* ================================================================= */}
      {fullDialogues.length > 0 && (
        <section className="game-card-frame bg-notebook-grid space-y-4 rounded-2xl border border-[#2a3e37] bg-[#131d1a]/90 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#253630] pb-3">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-[#faf6ed]">
                {!verifyState.verified && (
                  <Lock className="h-4 w-4 text-[#d98c3d]" />
                )}
                Tahap 2 • Dialog Penuh {profile.name} ({fullDialogues.length}{" "}
                Baris)
              </h2>
              <p className="mt-0.5 text-xs text-[#9cb0a6]">
                {verifyState.verified
                  ? "Terbuka penuh! Silakan pilih scene dan rekam dialog lengkap karakter ini."
                  : "Dialog lanjutan di bawah ini dapat dibaca, dan tombol upload akan terbuka otomatis setelah Nomor HP & Gmail kamu diverifikasi (lolos audisi) oleh Admin."}
              </p>
            </div>
          </div>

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
              Semua Scene ({fullDialogues.length})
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
                placeholder={`Cari dialog lanjutan ${profile.name}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <span className="text-xs text-[#9cb0a6]">
              Menampilkan {filteredFullDialogues.length} baris dialog lanjutan
            </span>
          </div>

          {filteredFullDialogues.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#2c4039] bg-[#0b1210]/80 p-6 text-center text-sm text-[#9cb0a6]">
              Tidak ada dialog lanjutan {profile.name} yang cocok dengan filter
              ini.
            </div>
          ) : (
            <div className="animate-dialogue-reveal space-y-4">
              {filteredFullDialogues.map((dialogue) => (
                <DialogueCard
                  key={dialogue.id}
                  dialogue={dialogue}
                  previewOnly={isPreviewMode}
                  isLocked={!verifyState.verified}
                  onSubmissionSuccess={refreshCharacterDialogues}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
