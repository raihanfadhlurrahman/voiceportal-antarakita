"use client";

import { useState } from "react";
import { Mic } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { InlineAudioPlayer } from "@/components/catalog/InlineAudioPlayer";
import { SubmissionModal } from "@/components/submission/SubmissionModal";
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

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Scene {dialogue.sceneNumber}</Badge>
          <Badge variant="secondary">{dialogue.characterName}</Badge>
          <span className="text-xs text-slate-500">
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
        <p className="text-xs italic text-amber-700">
          Arahan akting: {dialogue.emotionDirection}
        </p>
      )}

      <p className="rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-900">
        &ldquo;{dialogue.dialogueText}&rdquo;
      </p>

      {dialogue.submissions.length > 0 && (
        <div className="space-y-2 pt-1">
          <p className="text-xs font-medium text-slate-500">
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
    </Card>
  );
}
