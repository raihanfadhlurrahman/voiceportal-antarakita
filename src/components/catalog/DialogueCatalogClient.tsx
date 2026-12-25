"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { DialogueCard } from "@/components/catalog/DialogueCard";
import { DialogueFilterBar } from "@/components/catalog/DialogueFilterBar";
import type { PublicDialogueWithSubmissions } from "@/types";

interface DialogueCatalogClientProps {
  initialDialogues: PublicDialogueWithSubmissions[];
  isPreviewMode?: boolean;
}

export function DialogueCatalogClient({
  initialDialogues,
  isPreviewMode = false,
}: DialogueCatalogClientProps) {
  const router = useRouter();
  const [dialogues, setDialogues] =
    useState<PublicDialogueWithSubmissions[]>(initialDialogues);
  const [selectedCharacter, setSelectedCharacter] = useState("Semua");
  const [selectedScene, setSelectedScene] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDialogues = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return dialogues.filter((item) => {
      if (
        selectedCharacter !== "Semua" &&
        item.characterName !== selectedCharacter
      ) {
        return false;
      }

      if (
        selectedScene !== "all" &&
        item.sceneNumber !== Number(selectedScene)
      ) {
        return false;
      }

      if (query) {
        const haystack = [
          item.dialogueText,
          item.characterName,
          item.sceneTitle,
          item.sectionLabel,
          item.emotionDirection ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [dialogues, searchQuery, selectedCharacter, selectedScene]);

  async function refreshDialogues() {
    try {
      const res = await fetch("/api/dialogues", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          dialogues?: PublicDialogueWithSubmissions[];
        };
        if (data.dialogues) {
          setDialogues(data.dialogues);
        }
      }
    } finally {
      router.refresh();
    }
  }

  return (
    <div className="space-y-4">
      <DialogueFilterBar
        selectedCharacter={selectedCharacter}
        selectedScene={selectedScene}
        searchQuery={searchQuery}
        onCharacterChange={setSelectedCharacter}
        onSceneChange={setSelectedScene}
        onSearchChange={setSearchQuery}
      />

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          Menampilkan {filteredDialogues.length} dari {dialogues.length} baris
          dialog
        </span>
        {(selectedCharacter !== "Semua" ||
          selectedScene !== "all" ||
          searchQuery.trim() !== "") && (
          <button
            type="button"
            onClick={() => {
              setSelectedCharacter("Semua");
              setSelectedScene("all");
              setSearchQuery("");
            }}
            className="font-medium text-slate-700 underline hover:text-slate-900"
          >
            Reset filter
          </button>
        )}
      </div>

      {filteredDialogues.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Tidak ada baris dialog yang cocok dengan filter saat ini.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDialogues.map((dialogue) => (
            <DialogueCard
              key={dialogue.id}
              dialogue={dialogue}
              previewOnly={isPreviewMode}
              onSubmissionSuccess={refreshDialogues}
            />
          ))}
        </div>
      )}
    </div>
  );
}
