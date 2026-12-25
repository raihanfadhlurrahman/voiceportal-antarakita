"use client";

import { Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { AdminTalentItem } from "@/types";

interface TalentTableProps {
  talents?: AdminTalentItem[];
}

export function TalentTable({ talents = [] }: TalentTableProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <a
          href="/api/admin/talents?format=csv"
          className="inline-flex h-9 items-center gap-2 rounded-xl bg-[#d98c3d] px-4 text-sm font-semibold text-[#0d1412] shadow-sm shadow-[#d98c3d]/20 transition hover:bg-[#e59b4c]"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </a>
      </div>

      {talents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#2d413a] bg-[#141e1b]/80 p-8 text-center text-sm text-[#9cb0a6]">
          Belum ada data talent yang masuk.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#283a34] bg-[#141e1b]/95 shadow-lg shadow-black/30">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#253630] bg-[#0f1715] text-xs text-[#9cb0a6]">
              <tr>
                <th className="px-4 py-3">Nama Lengkap</th>
                <th className="px-4 py-3">Nama Credits</th>
                <th className="px-4 py-3">Kontak WA / Email</th>
                <th className="px-4 py-3">Rekaman</th>
                <th className="px-4 py-3">Consent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#22322c]">
              {talents.map((talent) => (
                <tr key={talent.id} className="transition hover:bg-[#192622]">
                  <td className="px-4 py-3 font-medium text-[#faf6ed]">
                    {talent.fullName}
                  </td>
                  <td className="px-4 py-3 text-[#d7dfd9]">
                    {talent.displayName}
                  </td>
                  <td className="px-4 py-3 text-[#d7dfd9]">{talent.contact}</td>
                  <td className="px-4 py-3 text-[#d7dfd9]">
                    {talent.submissionCount}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={talent.consentAgreed ? "success" : "warning"}>
                      {talent.consentAgreed ? "Disetujui" : "Belum"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
