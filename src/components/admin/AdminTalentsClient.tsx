"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  HardDrive,
  Search,
  UserCheck,
  Users,
} from "lucide-react";
import { TalentTable } from "@/components/admin/TalentTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AdminTalentItem, CharacterName } from "@/types";

interface AdminTalentsClientProps {
  initialTalents: AdminTalentItem[];
}

function buildThesisMarkdownTable(talents: AdminTalentItem[]): string {
  const header = [
    "### Rekap Data Partisipan / Pengisi Suara Game Edukasi 'Antara Kita'",
    "",
    "| No | Nama Lengkap | Nama Credits | Peran Karakter | Usia / Domisili | Status Informed Consent | Status Verifikasi | Tanggal Daftar |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
  ];

  const rows = talents.map((t, index) => {
    const roles = t.allowedCharacters?.length
      ? t.allowedCharacters.join(", ")
      : Array.from(new Set(t.submissions.map((s) => s.characterName))).join(", ") ||
        "-";
    const profile = `${t.age ? `${t.age} th` : "-"} / ${t.domicile ?? "-"}`;
    const consent = t.consentAgreed ? "Setuju (Disetujui)" : "Belum";
    const status = t.isVerified ? "Lolos Verifikasi" : "Menunggu";
    const dateStr = new Date(t.createdAt).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const esc = (v: string) => v.replace(/\|/g, "\\|").replace(/\n/g, " ");
    return `| ${index + 1} | ${esc(t.fullName)} | ${esc(t.displayName)} | ${esc(
      roles
    )} | ${esc(profile)} | ${consent} | ${status} | ${dateStr} |`;
  });

  return [...header, ...rows].join("\n");
}

export function AdminTalentsClient({
  initialTalents,
}: AdminTalentsClientProps) {
  const router = useRouter();
  const [talents, setTalents] = useState<AdminTalentItem[]>(initialTalents);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "verified" | "pending"
  >("all");
  const [copiedThesis, setCopiedThesis] = useState(false);

  const stats = useMemo(() => {
    const total = talents.length;
    const verified = talents.filter((t) => t.isVerified).length;
    const pending = total - verified;
    const totalBytes = talents.reduce(
      (sum, t) => sum + (t.totalAudioBytes || 0),
      0
    );
    const totalMb = (totalBytes / (1024 * 1024)).toFixed(2);
    return { total, verified, pending, totalMb };
  }, [talents]);

  const filteredTalents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return talents.filter((t) => {
      if (statusFilter === "verified" && !t.isVerified) return false;
      if (statusFilter === "pending" && t.isVerified) return false;
      if (q) {
        const hay = `${t.fullName} ${t.displayName} ${t.phoneNumber ?? ""} ${
          t.email ?? ""
        } ${t.domicile ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [talents, search, statusFilter]);

  async function handleToggleVerify(
    id: string,
    nextVerified: boolean,
    allowedCharacters?: CharacterName[] | null
  ) {
    setErrorMessage(null);
    const response = await fetch(`/api/admin/talents/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isVerified: nextVerified, allowedCharacters }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal mengubah status verifikasi.");
      return;
    }

    setTalents((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              isVerified: nextVerified,
              allowedCharacters:
                allowedCharacters !== undefined
                  ? allowedCharacters
                  : t.allowedCharacters,
            }
          : t
      )
    );
    router.refresh();
  }

  async function handleUpdateAllowedCharacters(
    id: string,
    allowedCharacters: CharacterName[] | null
  ) {
    setErrorMessage(null);
    const response = await fetch(`/api/admin/talents/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ allowedCharacters }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal menyimpan pembatasan karakter.");
      return;
    }

    setTalents((prev) =>
      prev.map((t) => (t.id === id ? { ...t, allowedCharacters } : t))
    );
    router.refresh();
  }

  async function handleDeleteTalent(
    id: string,
    fullName: string,
    audioCount: number
  ) {
    if (
      !window.confirm(
        `Hapus data talent "${fullName}" beserta ${audioCount} rekaman suaranya secara permanen dari Neon & Vercel Blob? Tindakan ini tidak dapat dibatalkan.`
      )
    ) {
      return;
    }

    setErrorMessage(null);
    const response = await fetch(`/api/admin/talents/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal menghapus data talent.");
      return;
    }

    setTalents((prev) => prev.filter((t) => t.id !== id));
    router.refresh();
  }

  async function handleCopyThesisTable() {
    const markdown = buildThesisMarkdownTable(filteredTalents);
    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedThesis(true);
      setTimeout(() => setCopiedThesis(false), 2500);
    } catch {
      setErrorMessage("Gagal menyalin tabel skripsi ke clipboard.");
    }
  }

  function handleDownloadThesisMarkdown() {
    const markdown = buildThesisMarkdownTable(filteredTalents);
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rekap-talent-skripsi-antara-kita.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4">
          <div className="flex items-center justify-between text-xs text-[#9cb0a6]">
            <span>Total Pendaftar</span>
            <Users className="h-4 w-4 text-[#f3c485]" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-[#faf6ed]">
            {stats.total}
          </div>
        </div>

        <div className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4">
          <div className="flex items-center justify-between text-xs text-[#9cb0a6]">
            <span>Menunggu Review</span>
            <Users className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-amber-300">
            {stats.pending}
          </div>
        </div>

        <div className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4">
          <div className="flex items-center justify-between text-xs text-[#9cb0a6]">
            <span>Lolos Verifikasi</span>
            <UserCheck className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-emerald-300">
            {stats.verified}
          </div>
        </div>

        <div className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4">
          <div className="flex items-center justify-between text-xs text-[#9cb0a6]">
            <span>Pemakaian Storage Blob</span>
            <HardDrive className="h-4 w-4 text-[#f3c485]" />
          </div>
          <div className="mt-1.5 text-2xl font-bold text-[#faf6ed]">
            {stats.totalMb} <span className="text-sm font-normal text-[#9cb0a6]">MB / 1000 MB</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8fa49a]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, HP, Gmail, domisili..."
              className="pl-9"
            />
          </div>

          <div className="inline-flex rounded-xl border border-[#283a34] bg-[#0f1715] p-0.5 text-xs">
            {[
              { key: "all", label: `Semua (${stats.total})` },
              { key: "pending", label: `Menunggu (${stats.pending})` },
              { key: "verified", label: `Lolos (${stats.verified})` },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  setStatusFilter(item.key as "all" | "verified" | "pending")
                }
                className={`rounded-lg px-3 py-1.5 font-medium transition ${
                  statusFilter === item.key
                    ? "bg-[#d98c3d] text-[#0d1412]"
                    : "text-[#9cb0a6] hover:text-[#faf6ed]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={handleCopyThesisTable}>
            {copiedThesis ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedThesis ? "Tabel Skripsi Tersalin!" : "Salin Tabel Skripsi"}
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={handleDownloadThesisMarkdown}
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Unduh Rekap Skripsi (.md)
          </Button>

          <a
            href="/api/admin/talents?format=csv"
            download="talents-antara-kita.csv"
            className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-[#d98c3d] px-3.5 text-xs font-semibold text-[#0d1412] shadow-sm shadow-[#d98c3d]/20 transition hover:bg-[#e59b4c]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </a>
        </div>
      </div>

      {errorMessage && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/15 px-3 py-2 text-xs text-red-300">
          {errorMessage}
        </p>
      )}

      <TalentTable
        talents={filteredTalents}
        onToggleVerify={handleToggleVerify}
        onUpdateAllowedCharacters={handleUpdateAllowedCharacters}
        onDeleteTalent={handleDeleteTalent}
      />
    </div>
  );
}
