"use client";

import { CheckCircle2, Download, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { AdminTalentItem } from "@/types";

interface TalentTableProps {
  talents?: AdminTalentItem[];
  onToggleVerify?: (id: string, nextVerified: boolean) => void;
}

export function TalentTable({ talents = [], onToggleVerify }: TalentTableProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <a
          href="/api/admin/talents?format=csv"
          download="talents-antara-kita.csv"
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
                <th className="px-4 py-3">Nama Lengkap &amp; Credits</th>
                <th className="px-4 py-3">Nomor HP &amp; Gmail</th>
                <th className="px-4 py-3">Profil &amp; Domisili</th>
                <th className="px-4 py-3">Rekaman &amp; Consent</th>
                <th className="px-4 py-3">Status Lolos</th>
                <th className="px-4 py-3 text-right">Aksi Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#22322c]">
              {talents.map((talent) => (
                <tr key={talent.id} className="transition hover:bg-[#192622]">
                  <td className="px-4 py-3">
                    <div className="font-medium text-[#faf6ed]">
                      {talent.fullName}
                    </div>
                    <div className="text-xs text-[#9cb0a6]">
                      Credits: {talent.displayName}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#d7dfd9]">
                    <div>HP: {talent.phoneNumber ?? talent.contact}</div>
                    {talent.email && (
                      <div className="text-[#9cb0a6]">Gmail: {talent.email}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#d7dfd9]">
                    <div>
                      {talent.gender ?? "-"}
                      {talent.age ? ` • ${talent.age} th` : ""}
                    </div>
                    <div className="text-[#9cb0a6]">
                      {talent.domicile ?? "-"}
                      {talent.voiceNotes ? ` • ${talent.voiceNotes}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge variant="secondary">
                        {talent.submissionCount} Audio
                      </Badge>
                      <Badge
                        variant={talent.consentAgreed ? "success" : "warning"}
                      >
                        {talent.consentAgreed ? "Consent OK" : "Belum"}
                      </Badge>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={talent.isVerified ? "success" : "warning"}>
                      {talent.isVerified ? "Terverifikasi" : "Menunggu"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      size="sm"
                      variant={talent.isVerified ? "outline" : "default"}
                      onClick={() =>
                        onToggleVerify?.(talent.id, !talent.isVerified)
                      }
                    >
                      {talent.isVerified ? (
                        <>
                          <ShieldAlert className="h-3.5 w-3.5" />
                          Batalkan
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Verifikasi (Lolos)
                        </>
                      )}
                    </Button>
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
