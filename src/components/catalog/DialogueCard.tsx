"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  Mic,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InlineAudioPlayer } from "@/components/catalog/InlineAudioPlayer";
import { SubmissionModal } from "@/components/submission/SubmissionModal";
import { getCharacterAccentColor } from "@/data/game-overview";
import type { PublicDialogueWithSubmissions, SubmissionStatus } from "@/types";

interface DialogueCardProps {
  dialogue: PublicDialogueWithSubmissions;
  previewOnly?: boolean;
  isLocked?: boolean;
  lockReason?: string;
  personalStatus?: SubmissionStatus | "missing" | null;
  onSubmissionSuccess?: () => void;
}

export function DialogueCard({
  dialogue,
  previewOnly = false,
  isLocked = false,
  lockReason,
  personalStatus = null,
  onSubmissionSuccess,
}: DialogueCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const accentColor = getCharacterAccentColor(dialogue.characterName);

  const disabled = previewOnly || isLocked;

  return (
    <div
      className={`game-card-frame bg-notebook-grid group relative mt-4 rounded-2xl border-2 bg-[#131d1a]/95 p-4 pt-5 text-[#f3eedd] transition-all duration-300 ${
        dialogue.isAuditionSample
          ? "border-[#d98c3d]/70 shadow-[0_0_24px_-10px_rgba(217,140,61,0.45)]"
          : personalStatus === "audition" || personalStatus === "selected"
            ? "border-emerald-500/45"
            : personalStatus === "rejected"
              ? "border-amber-500/60"
              : "border-[#2c4038] hover:border-[#d98c3d]/65"
      }`}
    >
      {/* Sudut dekoratif tipis ala kartu buku catatan game */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 rounded-tr-sm border-r-2 border-t-2 border-[#d98c3d]/35"
      />

      {/* Name Tag Box mengambang ala Visual Novel Antara Kita */}
      <span
        className="absolute -top-3.5 left-4 inline-flex items-center rounded-lg border border-white/15 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
        style={{ backgroundColor: accentColor }}
      >
        {dialogue.characterName}
      </span>

      <div className="flex flex-wrap items-center justify-between gap-2 pr-3">
        <div className="flex flex-wrap items-center gap-2">
          {dialogue.isAuditionSample && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#d98c3d] px-2.5 py-0.5 text-[11px] font-bold text-[#0a100e]">
              <Sparkles className="h-3 w-3" />
              Contoh Audisi
            </span>
          )}
          <Badge>Scene {dialogue.sceneNumber}</Badge>
          {personalStatus === "selected" && (
            <Badge variant="success">
              <CheckCircle2 className="mr-1 h-3 w-3" />
              Terpilih (Milikmu)
            </Badge>
          )}
          {personalStatus === "audition" && (
            <Badge variant="success">
              <CheckCircle2 className="mr-1 h-3 w-3" />
              Sudah Anda Isi
            </Badge>
          )}
          {personalStatus === "rejected" && (
            <Badge variant="warning">
              <AlertTriangle className="mr-1 h-3 w-3" />
              Perlu Upload Ulang
            </Badge>
          )}
          {personalStatus === "missing" && (
            <Badge variant="secondary">Belum Anda Isi</Badge>
          )}
          <span className="text-xs text-[#9cb0a6]">
            {dialogue.sceneTitle} • {dialogue.sectionLabel} (#{dialogue.lineOrder})
          </span>
        </div>

        <Button
          size="sm"
          variant={isLocked ? "outline" : "default"}
          disabled={disabled}
          title={
            previewOnly
              ? "Hubungkan Neon & jalankan npm run db:seed untuk mengaktifkan upload"
              : isLocked
                ? lockReason ??
                  "Terbuka setelah Nomor HP & Gmail diverifikasi Admin"
                : undefined
          }
          onClick={() => setModalOpen(true)}
        >
          {isLocked ? (
            <>
              <Lock className="h-3.5 w-3.5 text-[#f3c485]" />
              {lockReason ? "Karakter Lain" : "Terkunci (Butuh Verifikasi)"}
            </>
          ) : (
            <>
              <Mic className="h-3.5 w-3.5" />
              {personalStatus === "rejected" ||
              personalStatus === "audition" ||
              personalStatus === "selected"
                ? "Upload Ulang Suara"
                : "Upload / Rekam Suara"}
            </>
          )}
        </Button>
      </div>

      {dialogue.emotionDirection && (
        <p className="mt-2.5 text-xs italic text-[#f3c485]">
          Arahan akting: {dialogue.emotionDirection}
        </p>
      )}

      <div className="relative mt-2.5 rounded-xl border border-[#283b34] bg-[#0b1210]/90 px-4 py-3 pr-9 shadow-inner">
        <p className="text-sm leading-relaxed text-[#faf6ed]">
          &ldquo;{dialogue.dialogueText}&rdquo;
        </p>
        <span
          aria-hidden="true"
          className="animate-bounce-arrow absolute bottom-2 right-3 text-[11px] text-[#d98c3d]"
        >
          ▼
        </span>
      </div>

      {dialogue.submissions.length > 0 && (
        <div className="mt-3 space-y-2 pt-1">
          <p className="text-xs font-medium text-[#9cb0a6]">
            Rekaman Masuk ({dialogue.submissions.length})
          </p>
          {dialogue.submissions.map((submission) => (
            <InlineAudioPlayer key={submission.id} submission={submission} />
          ))}
        </div>
      )}

      {modalOpen && !disabled && (
        <SubmissionModal
          dialogue={dialogue}
          onClose={() => setModalOpen(false)}
          onSuccess={onSubmissionSuccess}
        />
      )}
    </div>
  );
}
