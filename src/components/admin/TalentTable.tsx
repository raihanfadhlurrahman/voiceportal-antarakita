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
          className="inline-flex h-9 items-center gap-2 rounded-md bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </a>
      </div>

      {talents.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Belum ada data talent yang masuk.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
              <tr>
                <th className="px-4 py-3">Nama Lengkap</th>
                <th className="px-4 py-3">Nama Credits</th>
                <th className="px-4 py-3">Kontak WA / Email</th>
                <th className="px-4 py-3">Rekaman</th>
                <th className="px-4 py-3">Consent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {talents.map((talent) => (
                <tr key={talent.id}>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {talent.fullName}
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {talent.displayName}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{talent.contact}</td>
                  <td className="px-4 py-3 text-slate-700">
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
