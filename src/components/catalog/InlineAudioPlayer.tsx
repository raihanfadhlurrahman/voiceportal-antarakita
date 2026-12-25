"use client";

import type { PublicSubmission } from "@/types";
import { Badge } from "@/components/ui/badge";

interface InlineAudioPlayerProps {
  submission: PublicSubmission;
}

export function InlineAudioPlayer({ submission }: InlineAudioPlayerProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-[#283a34] bg-[#0f1715]/90 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#5e8e73]" />
        <span className="text-sm font-medium text-[#f3eedd]">
          {submission.talentDisplayName}
        </span>
        {submission.status === "selected" && (
          <Badge variant="success">Terpilih</Badge>
        )}
      </div>
      <audio
        controls
        preload="none"
        src={submission.audioUrl}
        className="h-8 w-full rounded-lg sm:w-72"
      />
    </div>
  );
}
