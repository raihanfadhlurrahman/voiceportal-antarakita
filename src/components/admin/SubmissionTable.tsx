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
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        Belum ada rekaman suara masuk untuk dikurasi.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
          <tr>
            <th className="px-4 py-3">Scene / Karakter</th>
            <th className="px-4 py-3">Pengisi Suara</th>
            <th className="px-4 py-3">Audio</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((item) => {
            const downloadName = buildStructuredDownloadFilename({
              sceneNumber: item.sceneNumber,
              characterName: item.characterName,
              lineOrder: item.lineOrder,
              talentDisplayName: item.talentDisplayName,
              mimeType: item.mimeType,
            });

            return (
              <tr key={item.id}>
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900">
                    Scene {item.sceneNumber} — {item.characterName}
                  </div>
                  <div className="line-clamp-1 text-xs text-slate-500">
                    Line #{item.lineOrder}: {item.dialogueText}
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-slate-800">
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
                      className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-100"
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
