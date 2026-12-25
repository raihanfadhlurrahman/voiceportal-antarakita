"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import JSZip from "jszip";
import {
  Archive,
  Check,
  Copy,
  Filter,
  Search,
  Sparkles,
} from "lucide-react";
import { ProductionMatrix } from "@/components/admin/ProductionMatrix";
import { SubmissionTable } from "@/components/admin/SubmissionTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getExtensionFromMime } from "@/lib/blob";
import { CHARACTERS, SCENES } from "@/lib/constants";
import type {
  AdminSubmissionItem,
  DialogueProgressStat,
  SubmissionStatus,
} from "@/types";

interface AdminSubmissionsClientProps {
  initialItems: AdminSubmissionItem[];
  productionStats: {
    totalDialogues: number;
    selectedDialoguesCount: number;
    byCharacter: DialogueProgressStat[];
    byScene: DialogueProgressStat[];
  };
}

function sanitizePart(value: string): string {
  return (
    value
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, "_")
      .replace(/^_+|_+$/g, "") || "Unknown"
  );
}

export function AdminSubmissionsClient({
  initialItems,
  productionStats,
}: AdminSubmissionsClientProps) {
  const router = useRouter();
  const [items, setItems] = useState<AdminSubmissionItem[]>(initialItems);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [characterFilter, setCharacterFilter] = useState("Semua");
  const [sceneFilter, setSceneFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | SubmissionStatus>(
    "all"
  );
  const [onlyAuditionSamples, setOnlyAuditionSamples] = useState(false);

  const [zipProgress, setZipProgress] = useState<string | null>(null);
  const [copiedCredits, setCopiedCredits] = useState(false);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (characterFilter !== "Semua" && item.characterName !== characterFilter) {
        return false;
      }
      if (sceneFilter !== "all" && item.sceneNumber !== Number(sceneFilter)) {
        return false;
      }
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (onlyAuditionSamples && !item.isAuditionSample) {
        return false;
      }
      if (q) {
        const hay =
          `${item.talentDisplayName} ${item.dialogueText} ${item.characterName} Scene ${item.sceneNumber}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    items,
    search,
    characterFilter,
    sceneFilter,
    statusFilter,
    onlyAuditionSamples,
  ]);

  const selectedItems = useMemo(
    () => items.filter((item) => item.status === "selected"),
    [items]
  );

  async function handleStatusChange(id: string, status: SubmissionStatus) {
    setErrorMessage(null);
    const response = await fetch(`/api/admin/submissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal memperbarui status rekaman.");
      return;
    }

    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (
      !window.confirm(
        "Hapus rekaman audio ini secara permanen dari Neon dan Vercel Blob?"
      )
    ) {
      return;
    }

    setErrorMessage(null);
    const response = await fetch(`/api/admin/submissions/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal menghapus rekaman.");
      return;
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
    router.refresh();
  }

  async function handleDownloadUnityZip() {
    const targets = selectedItems.filter((item) => {
      if (characterFilter !== "Semua" && item.characterName !== characterFilter) {
        return false;
      }
      if (sceneFilter !== "all" && item.sceneNumber !== Number(sceneFilter)) {
        return false;
      }
      return true;
    });

    if (targets.length === 0) {
      setErrorMessage(
        "Belum ada audio berstatus 'Terpilih (Selected)' pada filter saat ini untuk dikemas ke ZIP Unity."
      );
      return;
    }

    setErrorMessage(null);
    setZipProgress(`Menyiapkan 0/${targets.length}...`);

    try {
      const zip = new JSZip();
      const sortedTargets = [...targets].sort(
        (a, b) => a.sceneNumber - b.sceneNumber || a.lineOrder - b.lineOrder
      );

      const mappingEntries: Array<{
        unityPath: string;
        sceneNumber: number;
        sceneTitle: string;
        characterName: string;
        lineOrder: number;
        dialogueId: number;
        talentDisplayName: string;
        dialogueText: string;
      }> = [];

      let completed = 0;
      for (const item of sortedTargets) {
        const res = await fetch(item.audioUrl);
        if (!res.ok) {
          throw new Error(`Gagal mengunduh audio Line #${item.lineOrder} (${item.characterName})`);
        }
        const blob = await res.blob();
        const ext = getExtensionFromMime(item.mimeType);
        const lineStr = String(item.lineOrder).padStart(2, "0");
        const folder = `Scene${item.sceneNumber}`;
        const fileName = `sc${item.sceneNumber}_${lineStr}_${sanitizePart(
          item.characterName
        )}_${sanitizePart(item.talentDisplayName)}.${ext}`;
        const entryPath = `${folder}/${fileName}`;

        zip.file(entryPath, blob);
        mappingEntries.push({
          unityPath: entryPath,
          sceneNumber: item.sceneNumber,
          sceneTitle: item.sceneTitle,
          characterName: item.characterName,
          lineOrder: item.lineOrder,
          dialogueId: item.dialogueId,
          talentDisplayName: item.talentDisplayName,
          dialogueText: item.dialogueText,
        });

        completed += 1;
        setZipProgress(`Mengunduh ${completed}/${sortedTargets.length}...`);
      }

      const txtLines = [
        "PETA FILE AUDIO VOICE OVER — ANTARA KITA (UNITY READY)",
        `Total file terpilih: ${mappingEntries.length}`,
        "================================================================",
        ...mappingEntries.map(
          (m) =>
            `${m.unityPath}\n  Scene ${m.sceneNumber} | Line #${m.lineOrder} | ${m.characterName} (${m.talentDisplayName})\n  "${m.dialogueText}"`
        ),
      ];

      zip.file("mapping_unity.txt", txtLines.join("\n\n"));
      zip.file("mapping_unity.json", JSON.stringify(mappingEntries, null, 2));

      setZipProgress("Mengompres file ZIP...");
      const zipBlob = await zip.generateAsync({ type: "blob" });

      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `unity-voiceover-antarakita${
        sceneFilter !== "all" ? `-scene${sceneFilter}` : ""
      }.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setZipProgress(null);
    } catch (err) {
      console.error("ZIP packaging error:", err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Gagal membuat paket ZIP audio Unity."
      );
      setZipProgress(null);
    }
  }

  async function handleCopyCredits() {
    const mapByChar = new Map<string, Set<string>>();
    for (const charName of CHARACTERS) {
      mapByChar.set(charName, new Set());
    }

    const pool = selectedItems.length > 0 ? selectedItems : items;
    for (const item of pool) {
      const set = mapByChar.get(item.characterName) ?? new Set<string>();
      set.add(item.talentDisplayName);
      mapByChar.set(item.characterName, set);
    }

    const lines = [
      "VOICE OVER CREDITS — GAME EDUKASI 'ANTARA KITA'",
      ...Array.from(mapByChar.entries()).map(([charName, names]) => {
        const list = Array.from(names);
        return `• ${charName}: ${list.length > 0 ? list.join(", ") : "(Belum dipilih)"}`;
      }),
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedCredits(true);
      setTimeout(() => setCopiedCredits(false), 2500);
    } catch {
      setErrorMessage("Gagal menyalin Credits ke clipboard.");
    }
  }

  return (
    <div className="space-y-4">
      <ProductionMatrix
        totalDialogues={productionStats.totalDialogues}
        selectedDialoguesCount={productionStats.selectedDialoguesCount}
        byCharacter={productionStats.byCharacter}
        byScene={productionStats.byScene}
        onSelectCharacter={(charName) =>
          setCharacterFilter((prev) => (prev === charName ? "Semua" : charName))
        }
        onSelectScene={(sceneNum) =>
          setSceneFilter((prev) => (prev === sceneNum ? "all" : sceneNum))
        }
      />

      <div className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid flex-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8fa49a]" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari pengisi suara / dialog..."
                className="pl-9"
              />
            </div>

            <select
              value={characterFilter}
              onChange={(e) => setCharacterFilter(e.target.value)}
              className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd] outline-none focus:border-[#d98c3d]"
            >
              <option value="Semua">Semua Karakter</option>
              {CHARACTERS.map((charName) => (
                <option key={charName} value={charName}>
                  {charName}
                </option>
              ))}
            </select>

            <select
              value={sceneFilter}
              onChange={(e) => setSceneFilter(e.target.value)}
              className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd] outline-none focus:border-[#d98c3d]"
            >
              <option value="all">Semua Scene (0–8)</option>
              {SCENES.map((sc) => (
                <option key={sc.number} value={String(sc.number)}>
                  {sc.title}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "all" | SubmissionStatus)
              }
              className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd] outline-none focus:border-[#d98c3d]"
            >
              <option value="all">Semua Status</option>
              <option value="audition">Menunggu (Audisi)</option>
              <option value="selected">Terpilih (Selected)</option>
              <option value="rejected">Ditolak (Rejected)</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyAuditionSamples((prev) => !prev)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition ${
                onlyAuditionSamples
                  ? "border-[#d98c3d] bg-[#d98c3d]/20 text-[#f3c485]"
                  : "border-[#2b4038] bg-[#0f1715] text-[#9cb0a6] hover:text-[#faf6ed]"
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              Contoh Audisi
            </button>

            <Button
              size="sm"
              variant="outline"
              onClick={handleCopyCredits}
              title="Salin daftar nama Credits otomatis dari audio Selected"
            >
              {copiedCredits ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedCredits ? "Credits Tersalin!" : "Salin Credits Game"}
            </Button>

            <Button
              size="sm"
              onClick={handleDownloadUnityZip}
              disabled={Boolean(zipProgress)}
            >
              {zipProgress ? (
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              ) : (
                <Archive className="h-3.5 w-3.5" />
              )}
              {zipProgress ?? `Download Paket Unity (.zip)`}
            </Button>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8fa49a]">
          <span>
            Menampilkan <strong className="text-[#faf6ed]">{filteredItems.length}</strong> dari{" "}
            {items.length} rekaman masuk ({selectedItems.length} berstatus Terpilih).
          </span>
          {(characterFilter !== "Semua" ||
            sceneFilter !== "all" ||
            statusFilter !== "all" ||
            onlyAuditionSamples ||
            search) && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCharacterFilter("Semua");
                setSceneFilter("all");
                setStatusFilter("all");
                setOnlyAuditionSamples(false);
              }}
              className="text-[#f3c485] underline-offset-2 hover:underline"
            >
              Reset Semua Filter
            </button>
          )}
        </div>
      </div>

      {errorMessage && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/15 px-3 py-2 text-xs text-red-300">
          {errorMessage}
        </p>
      )}

      <SubmissionTable
        items={filteredItems}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}
