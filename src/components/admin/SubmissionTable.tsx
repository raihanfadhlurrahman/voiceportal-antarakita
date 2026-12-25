"use client";

import { Download, Trash2, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildStructuredDownloadFilename } from "@/lib/blob";
import type { AdminSubmissionItem, SubmissionStatus } from "@/types";

interface SubmissionTableProps {
  items?: AdminSubmissionItem[];
  onStatusChange?: (id: string, status: SubmissionStatus) => void;
  onDelete?: (id: string) => void;
}

export function SubmissionTable({
  items = [],
  onStatusChange,
  onDelete,
}: SubmissionTableProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#2d413a] bg-[#141e1b]/80 p-8 text-center text-sm text-[#9cb0a6]">
        Belum ada rekaman suara masuk untuk dikurasi.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#283a34] bg-[#141e1b]/95 shadow-lg shadow-black/30">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[#253630] bg-[#0f1715] text-xs text-[#9cb0a6]">
          <tr>
            <th className="px-4 py-3">Scene / Karakter</th>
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
                <td className="px-4 py-3">
                  <div className="font-medium text-[#faf6ed]">
                    Scene {item.sceneNumber} — {item.characterName}
                  </div>
                  <div className="line-clamp-1 text-xs text-[#9cb0a6]">
                    Line #{item.lineOrder}: {item.dialogueText}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-[#e3ddd0]">
                  {item.talentDisplayName}
                </td>
                <td className="px-4 py-3">
                  <audio controls preload="none" src={item.audioUrl} className="h-8 w-56" />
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
                    {item.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onStatusChange?.(item.id, "selected")}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Pilih
                    </Button>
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
