"use client";

import {
  CheckCircle2,
  Download,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildStructuredDownloadFilename } from "@/lib/blob";
import type { AdminSubmissionItem, SubmissionStatus } from "@/types";

interface SubmissionTableProps {
  items?: AdminSubmissionItem[];
  onStatusChange?: (id: string, status: SubmissionStatus) => void;
  onDelete?: (id: string) => void;
}

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "-";
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function SubmissionTable({
  items = [],
  onStatusChange,
  onDelete,
}: SubmissionTableProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#2d413a] bg-[#141e1b]/80 p-8 text-center text-sm text-[#9cb0a6]">
        Tidak ada rekaman suara yang cocok dengan filter saat ini.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#283a34] bg-[#141e1b]/95 shadow-lg shadow-black/30">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[#253630] bg-[#0f1715] text-xs text-[#9cb0a6]">
          <tr>
            <th className="px-4 py-3">Scene / Karakter &amp; Dialog</th>
            <th className="px-4 py-3">Pengisi Suara</th>
            <th className="px-4 py-3">Audio</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#22322c]">
          {items.map((item) => {
            const downloadName = buildStructuredDownloadFilename({
              sceneNumber: item.sceneNumber,
              characterName: item.characterName,
              lineOrder: item.lineOrder,
              talentDisplayName: item.talentDisplayName,
              mimeType: item.mimeType,
            });

            return (
              <tr key={item.id} className="transition hover:bg-[#192622]">
                <td className="max-w-xs px-4 py-3">
                  <div className="flex flex-wrap items-center gap-1.5 font-medium text-[#faf6ed]">
                    <span>
                      Scene {item.sceneNumber} — {item.characterName}
                    </span>
                    {item.isAuditionSample && (
                      <Badge variant="warning">Contoh Audisi</Badge>
                    )}
                  </div>
                  <div className="mt-0.5 line-clamp-2 text-xs text-[#9cb0a6]">
                    Line #{item.lineOrder}: {item.dialogueText}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium text-[#e3ddd0]">
                    {item.talentDisplayName}
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[#8fa49a]">
                    <Badge
                      variant={item.talentIsVerified ? "success" : "secondary"}
                    >
                      {item.talentIsVerified ? "Talent Lolos" : "Belum Verifikasi"}
                    </Badge>
                    <span>{formatBytes(item.fileSizeBytes)}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <audio
                    controls
                    preload="none"
                    src={item.audioUrl}
                    className="h-8 w-56"
                  />
                </td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      item.status === "selected"
                        ? "success"
                        : item.status === "rejected"
                          ? "warning"
                          : "secondary"
                    }
                  >
                    {item.status === "selected"
                      ? "Terpilih"
                      : item.status === "rejected"
                        ? "Ditolak"
                        : "Audisi"}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {item.status !== "selected" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onStatusChange?.(item.id, "selected")}
                        title="Jadikan suara terpilih untuk game"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        Pilih
                      </Button>
                    )}
                    {item.status !== "rejected" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onStatusChange?.(item.id, "rejected")}
                        title="Tolak / sembunyikan dari portal publik"
                      >
                        <XCircle className="h-3.5 w-3.5 text-amber-400" />
                        Tolak
                      </Button>
                    )}
                    {item.status !== "audition" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onStatusChange?.(item.id, "audition")}
                        title="Kembalikan ke status audisi"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset
                      </Button>
                    )}
                    <a
                      href={item.audioUrl}
                      download={downloadName}
                      className="inline-flex h-8 items-center gap-1 rounded-xl border border-[#2e433c] bg-[#17231f] px-3 text-xs font-medium text-[#f3eedd] transition hover:border-[#d98c3d]/60 hover:bg-[#1f2f2a]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Unduh
                    </a>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onDelete?.(item.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
