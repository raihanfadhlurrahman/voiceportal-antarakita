"use client";

import { CHARACTERS, SCENES } from "@/lib/constants";
import { Input } from "@/components/ui/input";

interface DialogueFilterBarProps {
  selectedCharacter?: string;
  selectedScene?: string;
  searchQuery?: string;
  onCharacterChange?: (character: string) => void;
  onSceneChange?: (scene: string) => void;
  onSearchChange?: (search: string) => void;
}

export function DialogueFilterBar({
  selectedCharacter = "Semua",
  selectedScene = "all",
  searchQuery = "",
  onCharacterChange,
  onSceneChange,
  onSearchChange,
}: DialogueFilterBarProps) {
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex flex-wrap gap-2">
        {["Semua", ...CHARACTERS].map((character) => {
          const active = selectedCharacter === character;
          return (
            <button
              key={character}
              type="button"
              onClick={() => onCharacterChange?.(character)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                active
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {character}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <select
          aria-label="Filter Scene"
          value={selectedScene}
          onChange={(e) => onSceneChange?.(e.target.value)}
          className="h-9 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-slate-400 focus:outline-none"
        >
          <option value="all">Semua Scene (0–8)</option>
          {SCENES.map((scene) => (
            <option key={scene.number} value={String(scene.number)}>
              {scene.title}
            </option>
          ))}
        </select>

        <Input
          type="search"
          placeholder="Cari kata kunci dialog..."
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>
    </div>
  );
}
