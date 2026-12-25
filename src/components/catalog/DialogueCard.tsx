"use client";

import { useState } from "react";
import { Mic } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InlineAudioPlayer } from "@/components/catalog/InlineAudioPlayer";
import { SubmissionModal } from "@/components/submission/SubmissionModal";
import { getCharacterAccentColor } from "@/data/game-overview";
import type { PublicDialogueWithSubmissions } from "@/types";

interface DialogueCardProps {
  dialogue: PublicDialogueWithSubmissions;
  previewOnly?: boolean;
  onSubmissionSuccess?: () => void;
}

export function DialogueCard({
  dialogue,
  previewOnly = false,
  onSubmissionSuccess,
}: DialogueCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const accentColor = getCharacterAccentColor(dialogue.characterName);

  return (
    <div className="group relative mt-3 rounded-2xl border-2 border-[#2a3c35] bg-[#141e1b]/95 p-4 pt-5 text-[#f3eedd] shadow-lg shadow-black/30 transition-all duration-300 hover:border-[#d98c3d]/60">
      {/* Name Tag Box mengambang ala Visual Novel Antara Kita */}
      <span
        className="absolute -top-3 left-4 inline-flex items-center rounded-lg px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white shadow-md"
        style={{ backgroundColor: accentColor }}
      >
        {dialogue.characterName}
      </span>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Scene {dialogue.sceneNumber}</Badge>
          <span className="text-xs text-[#9cb0a6]">
            {dialogue.sceneTitle} • {dialogue.sectionLabel} (#{dialogue.lineOrder})
          </span>
        </div>

        <Button
          size="sm"
          disabled={previewOnly}
          title={
            previewOnly
              ? "Hubungkan Neon & jalankan npm run db:seed untuk mengaktifkan upload"
              : undefined
          }
          onClick={() => setModalOpen(true)}
        >
          <Mic className="h-3.5 w-3.5" />
          Upload / Rekam Suara
        </Button>
      </div>

      {dialogue.emotionDirection && (
        <p className="mt-2.5 text-xs italic text-[#f3c485]">
          Arahan akting: {dialogue.emotionDirection}
        </p>
      )}

      <div className="relative mt-2.5 rounded-xl border border-[#253630] bg-[#0f1715]/90 px-4 py-3 pr-9">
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

      {modalOpen && !previewOnly && (
        <SubmissionModal
          dialogue={dialogue}
          onClose={() => setModalOpen(false)}
          onSuccess={onSubmissionSuccess}
        />
      )}
    </div>
  );
}
