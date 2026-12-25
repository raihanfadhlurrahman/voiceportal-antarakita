"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  MessageCircle,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CHARACTERS } from "@/lib/constants";
import { toWhatsAppPhone } from "@/lib/talent-validation";
import type { AdminTalentItem, CharacterName } from "@/types";

interface TalentTableProps {
  talents?: AdminTalentItem[];
  onToggleVerify?: (
    id: string,
    nextVerified: boolean,
    allowedCharacters?: CharacterName[] | null
  ) => Promise<void> | void;
  onUpdateAllowedCharacters?: (
    id: string,
    allowedCharacters: CharacterName[] | null
  ) => Promise<void> | void;
  onDeleteTalent?: (id: string, fullName: string, audioCount: number) => void;
}

function formatBytesMb(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 MB";
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function buildWhatsAppApprovalUrl(talent: AdminTalentItem): string | null {
  const waNumber = talent.phoneNumber
    ? toWhatsAppPhone(talent.phoneNumber)
    : null;
  if (!waNumber) return null;

  const charList = talent.allowedCharacters?.length
    ? talent.allowedCharacters.join(", ")
    : "karakter yang kamu pilih";

  const message = [
    `Halo Kak ${talent.displayName}!`,
    `Terima kasih sudah mengikuti audisi Voice Over Game Edukasi "Antara Kita".`,
    ``,
    `Kabar baik: rekaman audisi kamu dinyatakan *LOLOS VERIFIKASI* untuk karakter *${charList}*!`,
    ``,
    `Sekarang kamu sudah bisa membuka dan mengisi dialog penuh lewat portal:`,
    `https://voiceportal-antarakita.vercel.app/`,
    ``,
    `Cukup buka halaman karakter tersebut lalu gunakan kolom *Cek Status & Progress Saya* dengan Nomor HP (${talent.phoneNumber}) dan Gmail (${talent.email ?? "-"}) yang sama saat mendaftar.`,
    `Terima kasih banyak atas partisipasinya!`,
  ].join("\n");

  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export function TalentTable({
  talents = [],
  onToggleVerify,
  onUpdateAllowedCharacters,
  onDeleteTalent,
}: TalentTableProps) {
  const [expandedAudioIds, setExpandedAudioIds] = useState<
    Record<string, boolean>
  >({});
  const [editingRolesId, setEditingRolesId] = useState<string | null>(null);
  const [draftRoles, setDraftRoles] = useState<CharacterName[]>([]);

  function toggleAudioDrawer(id: string) {
    setExpandedAudioIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function startEditRoles(talent: AdminTalentItem) {
    setEditingRolesId(talent.id);
    setDraftRoles(talent.allowedCharacters ?? []);
  }

  function toggleDraftRole(charName: CharacterName) {
    setDraftRoles((prev) =>
      prev.includes(charName)
        ? prev.filter((item) => item !== charName)
        : [...prev, charName]
    );
  }

  async function saveRoles(id: string) {
    const payload = draftRoles.length > 0 ? draftRoles : null;
    await onUpdateAllowedCharacters?.(id, payload);
    setEditingRolesId(null);
  }

  if (talents.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#2d413a] bg-[#141e1b]/80 p-8 text-center text-sm text-[#9cb0a6]">
        Tidak ada data talent yang sesuai dengan pencarian atau filter.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {talents.map((talent) => {
        const isAudioOpen = Boolean(expandedAudioIds[talent.id]);
        const isEditingRoles = editingRolesId === talent.id;
        const waUrl = buildWhatsAppApprovalUrl(talent);
        const submittedChars = Array.from(
          new Set(talent.submissions.map((s) => s.characterName))
        );

        return (
          <div
            key={talent.id}
            className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4 shadow-lg shadow-black/25 transition hover:border-[#365047]"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <div className="font-semibold text-[#faf6ed]">
                    {talent.fullName}
                  </div>
                  <div className="text-xs text-[#9cb0a6]">
                    Credits: <span className="text-[#f3c485]">{talent.displayName}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <Badge variant={talent.isVerified ? "success" : "warning"}>
                      {talent.isVerified ? "Terverifikasi" : "Menunggu"}
                    </Badge>
                    <Badge variant={talent.consentAgreed ? "success" : "warning"}>
                      {talent.consentAgreed ? "Consent OK" : "Belum Consent"}
                    </Badge>
                  </div>
                </div>

                <div className="text-xs text-[#d7dfd9]">
                  <div className="font-medium text-[#9cb0a6]">Kontak Verifikasi</div>
                  <div className="mt-1">HP: {talent.phoneNumber ?? talent.contact}</div>
                  {talent.email && (
                    <div className="break-all text-[#9cb0a6]">
                      Gmail: {talent.email}
                    </div>
                  )}
                </div>

                <div className="text-xs text-[#d7dfd9]">
                  <div className="font-medium text-[#9cb0a6]">Profil &amp; Domisili</div>
                  <div className="mt-1">
                    {talent.gender ?? "-"}
                    {talent.age ? ` • ${talent.age} th` : ""}
                  </div>
                  <div className="text-[#9cb0a6]">
                    {talent.domicile ?? "-"}
                    {talent.voiceNotes ? ` • ${talent.voiceNotes}` : ""}
                  </div>
                </div>

                <div className="text-xs text-[#d7dfd9]">
                  <div className="font-medium text-[#9cb0a6]">
                    Rekaman &amp; Hak Karakter
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary">
                      {talent.submissionCount} Audio ({formatBytesMb(talent.totalAudioBytes)})
                    </Badge>
                  </div>
                  <div className="mt-1.5 text-[11px] text-[#9cb0a6]">
                    Hak penuh:{" "}
                    <span className="font-medium text-[#f3eedd]">
                      {talent.allowedCharacters?.length
                        ? talent.allowedCharacters.join(", ")
                        : "Semua Karakter"}
                    </span>
                  </div>
                  {submittedChars.length > 0 && (
                    <div className="mt-0.5 text-[11px] text-[#8fa49a]">
                      Pernah isi: {submittedChars.join(", ")}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toggleAudioDrawer(talent.id)}
                >
                  <Headphones className="h-3.5 w-3.5 text-[#f3c485]" />
                  {isAudioOpen
                    ? "Tutup Audio"
                    : `Putar Audisi (${talent.submissionCount})`}
                  {isAudioOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    isEditingRoles ? setEditingRolesId(null) : startEditRoles(talent)
                  }
                >
                  Atur Karakter
                </Button>

                {waUrl && talent.isVerified && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Kabari Lolos (WA)
                  </a>
                )}

                <Button
                  size="sm"
                  variant={talent.isVerified ? "outline" : "default"}
                  onClick={() =>
                    onToggleVerify?.(
                      talent.id,
                      !talent.isVerified,
                      talent.allowedCharacters
                    )
                  }
                >
                  {talent.isVerified ? (
                    <>
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Batalkan Lolos
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verifikasi (Lolos)
                    </>
                  )}
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() =>
                    onDeleteTalent?.(
                      talent.id,
                      talent.fullName,
                      talent.submissionCount
                    )
                  }
                  title="Hapus permanen data talent & semua audio di Blob"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus
                </Button>
              </div>
            </div>

            {isEditingRoles && (
              <div className="mt-3 rounded-xl border border-[#2f453d] bg-[#0f1715] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#f3eedd]">
                    Batasi karakter dialog penuh untuk{" "}
                    <span className="text-[#f3c485]">{talent.displayName}</span>{" "}
                    <span className="font-normal text-[#8fa49a]">
                      (kosongkan semua centang jika boleh mengisi semua karakter)
                    </span>
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setDraftRoles([])}
                    >
                      Izinkan Semua
                    </Button>
                    <Button size="sm" onClick={() => saveRoles(talent.id)}>
                      Simpan Hak Karakter
                    </Button>
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {CHARACTERS.map((charName) => {
                    const checked = draftRoles.includes(charName);
                    return (
                      <button
                        key={charName}
                        type="button"
                        onClick={() => toggleDraftRole(charName)}
                        className={`rounded-xl border px-3 py-1 text-xs font-medium transition ${
                          checked
                            ? "border-[#d98c3d] bg-[#d98c3d]/20 text-[#f3c485]"
                            : "border-[#283a34] bg-[#141e1b] text-[#9cb0a6] hover:text-[#faf6ed]"
                        }`}
                      >
                        {checked ? "✓ " : ""}
                        {charName}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {isAudioOpen && (
              <div className="mt-3 space-y-2 rounded-xl border border-[#263832] bg-[#0f1715] p-3">
                {talent.submissions.length === 0 ? (
                  <p className="text-xs text-[#8fa49a]">
                    Talent ini belum mengunggah file audio apa pun.
                  </p>
                ) : (
                  talent.submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex flex-col gap-2 rounded-xl border border-[#21312b] bg-[#141e1b] p-2.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#faf6ed]">
                          <span>
                            Scene {sub.sceneNumber} — {sub.characterName} (Line #
                            {sub.lineOrder})
                          </span>
                          {sub.isAuditionSample && (
                            <Badge variant="warning">Contoh Audisi</Badge>
                          )}
                          <Badge
                            variant={
                              sub.status === "selected"
                                ? "success"
                                : sub.status === "rejected"
                                  ? "warning"
                                  : "secondary"
                            }
                          >
                            {sub.status}
                          </Badge>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#9cb0a6]">
                          {sub.dialogueText}
                        </p>
                      </div>
                      <audio
                        controls
                        preload="none"
                        src={sub.audioUrl}
                        className="h-8 w-full shrink-0 sm:w-64"
                      />
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
