"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Edit3,
  Plus,
  Save,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CHARACTERS, SCENES } from "@/lib/constants";
import type { AdminDialogueItem } from "@/types";

interface AdminDialoguesClientProps {
  initialDialogues: AdminDialogueItem[];
}

interface DialogueFormState {
  sceneNumber: number;
  characterName: string;
  lineOrder: number;
  sectionLabel: string;
  emotionDirection: string;
  dialogueText: string;
  isAuditionSample: boolean;
}

const EMPTY_FORM: DialogueFormState = {
  sceneNumber: 1,
  characterName: "Dito",
  lineOrder: 1,
  sectionLabel: "Bagian Utama",
  emotionDirection: "",
  dialogueText: "",
  isAuditionSample: false,
};

export function AdminDialoguesClient({
  initialDialogues,
}: AdminDialoguesClientProps) {
  const router = useRouter();
  const [dialogues, setDialogues] =
    useState<AdminDialogueItem[]>(initialDialogues);
  const [search, setSearch] = useState("");
  const [sceneFilter, setSceneFilter] = useState("all");
  const [characterFilter, setCharacterFilter] = useState("Semua");
  const [onlySamples, setOnlySamples] = useState(false);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createForm, setCreateForm] = useState<DialogueFormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<DialogueFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dialogues.filter((d) => {
      if (sceneFilter !== "all" && d.sceneNumber !== Number(sceneFilter)) {
        return false;
      }
      if (characterFilter !== "Semua" && d.characterName !== characterFilter) {
        return false;
      }
      if (onlySamples && !d.isAuditionSample) {
        return false;
      }
      if (q) {
        const hay =
          `${d.dialogueText} ${d.characterName} ${d.sectionLabel} ${d.emotionDirection ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [dialogues, search, sceneFilter, characterFilter, onlySamples]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/admin/dialogues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createForm),
      });
      const data = (await response.json()) as {
        dialogue?: AdminDialogueItem;
        error?: string;
      };

      if (!response.ok || !data.dialogue) {
        throw new Error(data.error ?? "Gagal menambah baris dialog.");
      }

      setDialogues((prev) =>
        [...prev, data.dialogue!].sort(
          (a, b) => a.sceneNumber - b.sceneNumber || a.lineOrder - b.lineOrder
        )
      );
      setCreateForm(EMPTY_FORM);
      setShowCreateForm(false);
      router.refresh();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Gagal menambah dialog."
      );
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: AdminDialogueItem) {
    setEditingId(item.id);
    setEditForm({
      sceneNumber: item.sceneNumber,
      characterName: item.characterName,
      lineOrder: item.lineOrder,
      sectionLabel: item.sectionLabel,
      emotionDirection: item.emotionDirection ?? "",
      dialogueText: item.dialogueText,
      isAuditionSample: item.isAuditionSample,
    });
  }

  async function handleSaveEdit(id: number) {
    setSaving(true);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/admin/dialogues/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = (await response.json()) as {
        dialogue?: AdminDialogueItem;
        error?: string;
      };

      if (!response.ok || !data.dialogue) {
        throw new Error(data.error ?? "Gagal memperbarui baris dialog.");
      }

      setDialogues((prev) =>
        prev
          .map((d) => (d.id === id ? data.dialogue! : d))
          .sort(
            (a, b) => a.sceneNumber - b.sceneNumber || a.lineOrder - b.lineOrder
          )
      );
      setEditingId(null);
      router.refresh();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Gagal menyimpan perubahan."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleSample(item: AdminDialogueItem) {
    setErrorMessage(null);
    const nextValue = !item.isAuditionSample;
    const response = await fetch(`/api/admin/dialogues/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isAuditionSample: nextValue }),
    });
    if (!response.ok) {
      setErrorMessage("Gagal mengubah status Contoh Audisi.");
      return;
    }
    setDialogues((prev) =>
      prev.map((d) =>
        d.id === item.id ? { ...d, isAuditionSample: nextValue } : d
      )
    );
    router.refresh();
  }

  async function handleDelete(item: AdminDialogueItem) {
    if (
      !window.confirm(
        `Hapus baris dialog Line #${item.lineOrder} (${item.characterName}, Scene ${item.sceneNumber}) beserta audio terkait jika ada?`
      )
    ) {
      return;
    }

    setErrorMessage(null);
    const response = await fetch(`/api/admin/dialogues/${item.id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      setErrorMessage("Gagal menghapus baris dialog.");
      return;
    }
    setDialogues((prev) => prev.filter((d) => d.id !== item.id));
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid flex-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8fa49a]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari teks dialog atau arahan emosi..."
              className="pl-9"
            />
          </div>

          <select
            value={characterFilter}
            onChange={(e) => setCharacterFilter(e.target.value)}
            className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd] outline-none focus:border-[#d98c3d]"
          >
            <option value="Semua">Semua Karakter</option>
            {CHARACTERS.map((c) => (
              <option key={c} value={c}>
                {c}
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
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlySamples((prev) => !prev)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-medium transition ${
              onlySamples
                ? "border-[#d98c3d] bg-[#d98c3d]/20 text-[#f3c485]"
                : "border-[#2b4038] bg-[#0f1715] text-[#9cb0a6] hover:text-[#faf6ed]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Contoh Audisi Saja
          </button>

          <Button
            size="sm"
            onClick={() => setShowCreateForm((prev) => !prev)}
          >
            <Plus className="h-3.5 w-3.5" />
            {showCreateForm ? "Tutup Form" : "Tambah Baris Dialog"}
          </Button>
        </div>
      </div>

      {showCreateForm && (
        <form
          onSubmit={handleCreate}
          className="space-y-3 rounded-2xl border border-[#d98c3d]/45 bg-[#16221e] p-4"
        >
          <h3 className="text-sm font-semibold text-[#faf6ed]">
            Tambah Baris Dialog Baru
          </h3>
          <div className="grid gap-3 sm:grid-cols-4">
            <select
              value={createForm.sceneNumber}
              onChange={(e) =>
                setCreateForm((p) => ({
                  ...p,
                  sceneNumber: Number(e.target.value),
                }))
              }
              className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd]"
            >
              {SCENES.map((sc) => (
                <option key={sc.number} value={sc.number}>
                  {sc.title}
                </option>
              ))}
            </select>
            <select
              value={createForm.characterName}
              onChange={(e) =>
                setCreateForm((p) => ({ ...p, characterName: e.target.value }))
              }
              className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd]"
            >
              {CHARACTERS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <Input
              type="number"
              min={1}
              value={createForm.lineOrder}
              onChange={(e) =>
                setCreateForm((p) => ({
                  ...p,
                  lineOrder: Number(e.target.value),
                }))
              }
              placeholder="Urutan Line"
            />
            <Input
              value={createForm.sectionLabel}
              onChange={(e) =>
                setCreateForm((p) => ({ ...p, sectionLabel: e.target.value }))
              }
              placeholder="Bagian (contoh: Konflik Kantin)"
              required
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              value={createForm.emotionDirection}
              onChange={(e) =>
                setCreateForm((p) => ({
                  ...p,
                  emotionDirection: e.target.value,
                }))
              }
              placeholder="Arahan emosi (opsional, misal: Tegas, sedikit cemas)"
            />
            <label className="flex items-center gap-2 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 py-2 text-xs text-[#e3ddd0]">
              <input
                type="checkbox"
                checked={createForm.isAuditionSample}
                onChange={(e) =>
                  setCreateForm((p) => ({
                    ...p,
                    isAuditionSample: e.target.checked,
                  }))
                }
              />
              Jadikan Contoh Audisi Publik (bisa diisi sebelum verifikasi)
            </label>
          </div>
          <textarea
            value={createForm.dialogueText}
            onChange={(e) =>
              setCreateForm((p) => ({ ...p, dialogueText: e.target.value }))
            }
            rows={2}
            placeholder="Teks dialog yang harus diucapkan voice talent..."
            className="w-full rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 py-2 text-sm text-[#f3eedd] outline-none focus:border-[#d98c3d]"
            required
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowCreateForm(false)}
            >
              Batal
            </Button>
            <Button type="submit" size="sm" disabled={saving}>
              <Save className="h-3.5 w-3.5" />
              {saving ? "Menyimpan..." : "Simpan Dialog Baru"}
            </Button>
          </div>
        </form>
      )}

      {errorMessage && (
        <p className="rounded-xl border border-red-500/40 bg-red-500/15 px-3 py-2 text-xs text-red-300">
          {errorMessage}
        </p>
      )}

      <div className="text-xs text-[#8fa49a]">
        Menampilkan <strong className="text-[#faf6ed]">{filtered.length}</strong>{" "}
        dari {dialogues.length} baris naskah.
      </div>

      <div className="space-y-2.5">
        {filtered.map((item) => {
          const isEditing = editingId === item.id;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4"
            >
              {isEditing ? (
                <div className="space-y-3">
                  <div className="grid gap-2.5 sm:grid-cols-4">
                    <select
                      value={editForm.sceneNumber}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          sceneNumber: Number(e.target.value),
                        }))
                      }
                      className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd]"
                    >
                      {SCENES.map((sc) => (
                        <option key={sc.number} value={sc.number}>
                          {sc.title}
                        </option>
                      ))}
                    </select>
                    <select
                      value={editForm.characterName}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          characterName: e.target.value,
                        }))
                      }
                      className="h-9 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 text-xs text-[#f3eedd]"
                    >
                      {CHARACTERS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <Input
                      type="number"
                      min={1}
                      value={editForm.lineOrder}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          lineOrder: Number(e.target.value),
                        }))
                      }
                    />
                    <Input
                      value={editForm.sectionLabel}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          sectionLabel: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <Input
                      value={editForm.emotionDirection}
                      onChange={(e) =>
                        setEditForm((p) => ({
                          ...p,
                          emotionDirection: e.target.value,
                        }))
                      }
                      placeholder="Arahan emosi"
                    />
                    <label className="flex items-center gap-2 rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 py-2 text-xs text-[#e3ddd0]">
                      <input
                        type="checkbox"
                        checked={editForm.isAuditionSample}
                        onChange={(e) =>
                          setEditForm((p) => ({
                            ...p,
                            isAuditionSample: e.target.checked,
                          }))
                        }
                      />
                      Contoh Audisi Publik
                    </label>
                  </div>
                  <textarea
                    value={editForm.dialogueText}
                    onChange={(e) =>
                      setEditForm((p) => ({
                        ...p,
                        dialogueText: e.target.value,
                      }))
                    }
                    rows={2}
                    className="w-full rounded-xl border border-[#2b4038] bg-[#0f1715] px-3 py-2 text-sm text-[#f3eedd] outline-none focus:border-[#d98c3d]"
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingId(null)}
                    >
                      <X className="h-3.5 w-3.5" />
                      Batal
                    </Button>
                    <Button
                      size="sm"
                      disabled={saving}
                      onClick={() => handleSaveEdit(item.id)}
                    >
                      <Save className="h-3.5 w-3.5" />
                      Simpan Perubahan
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <Badge variant="secondary">
                        Scene {item.sceneNumber} • Line #{item.lineOrder}
                      </Badge>
                      <span className="font-semibold text-[#f3c485]">
                        {item.characterName}
                      </span>
                      <span className="text-[#8fa49a]">
                        • {item.sectionLabel}
                      </span>
                      {item.isAuditionSample && (
                        <Badge variant="warning">Contoh Audisi</Badge>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-[#faf6ed]">
                      &ldquo;{item.dialogueText}&rdquo;
                    </p>
                    {item.emotionDirection && (
                      <p className="text-xs italic text-[#9cb0a6]">
                        Arahan emosi: {item.emotionDirection}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleSample(item)}
                      title="Ubah status Contoh Audisi"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#f3c485]" />
                      {item.isAuditionSample ? "Lepas Contoh" : "Set Contoh"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => startEdit(item)}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(item)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Hapus
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
