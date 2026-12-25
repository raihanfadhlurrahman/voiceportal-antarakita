"use client";

import type { PublicSubmission } from "@/types";
import { Badge } from "@/components/ui/badge";

interface InlineAudioPlayerProps {
  submission: PublicSubmission;
}

export function InlineAudioPlayer({ submission }: InlineAudioPlayerProps) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-slate-100 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-slate-800">
          {submission.talentDisplayName}
        </span>
        {submission.status === "selected" && (
          <Badge variant="success">Terpilih</Badge>
        )}
      </div>
      <audio controls preload="none" src={submission.audioUrl} className="h-8 w-full sm:w-72" />
    </div>
  );
}
