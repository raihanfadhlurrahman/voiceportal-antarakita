"use client";

import { useState } from "react";
import { BarChart3, ChevronDown, ChevronUp } from "lucide-react";
import type { DialogueProgressStat } from "@/types";

interface ProductionMatrixProps {
  totalDialogues: number;
  selectedDialoguesCount: number;
  byCharacter: DialogueProgressStat[];
  byScene: DialogueProgressStat[];
  onSelectCharacter?: (characterName: string) => void;
  onSelectScene?: (sceneNumber: string) => void;
}

export function ProductionMatrix({
  totalDialogues,
  selectedDialoguesCount,
  byCharacter,
  byScene,
  onSelectCharacter,
  onSelectScene,
}: ProductionMatrixProps) {
  const [tab, setTab] = useState<"character" | "scene">("character");
  const [expanded, setExpanded] = useState(true);

  const overallPercent =
    totalDialogues > 0
      ? Math.round((selectedDialoguesCount / totalDialogues) * 100)
      : 0;

  const activeList = tab === "character" ? byCharacter : byScene;

  return (
    <div className="rounded-2xl border border-[#283a34] bg-[#141e1b]/95 p-4 shadow-lg shadow-black/20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d98c3d]/35 bg-[#d98c3d]/15 text-[#f3c485]">
            <BarChart3 className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#faf6ed]">
              Production Matrix Kelengkapan Suara
            </h2>
            <p className="text-xs text-[#9cb0a6]">
              Total Dialog Terisi (Selected):{" "}
              <span className="font-semibold text-[#f3c485]">
                {selectedDialoguesCount} / {totalDialogues} dialog ({overallPercent}
                %)
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[#283a34] bg-[#0f1715] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setTab("character")}
              className={`rounded-lg px-3 py-1 font-medium transition ${
                tab === "character"
                  ? "bg-[#d98c3d] text-[#0d1412]"
                  : "text-[#9cb0a6] hover:text-[#faf6ed]"
              }`}
            >
              Per Karakter
            </button>
            <button
              type="button"
              onClick={() => setTab("scene")}
              className={`rounded-lg px-3 py-1 font-medium transition ${
                tab === "scene"
                  ? "bg-[#d98c3d] text-[#0d1412]"
                  : "text-[#9cb0a6] hover:text-[#faf6ed]"
              }`}
            >
              Per Scene (0–8)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#2c4039] bg-[#0f1715] px-2.5 py-1.5 text-xs text-[#c7d4cd] hover:border-[#d98c3d]/50"
          >
            {expanded ? (
              <>
                Tutup <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Buka <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {activeList.map((stat) => {
            const pctSelected =
              stat.totalLines > 0
                ? Math.round((stat.selectedLines / stat.totalLines) * 100)
                : 0;
            const pctAny =
              stat.totalLines > 0
                ? Math.round((stat.linesWithAnyAudio / stat.totalLines) * 100)
                : 0;

            return (
              <button
                key={stat.key}
                type="button"
                onClick={() => {
                  if (tab === "character") {
                    onSelectCharacter?.(stat.key);
                  } else {
                    onSelectScene?.(stat.key);
                  }
                }}
                className="rounded-xl border border-[#253630] bg-[#0f1715]/90 p-3 text-left transition hover:border-[#d98c3d]/60 hover:bg-[#17231f]"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-semibold text-[#faf6ed]">
                    {stat.label}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-[#f3c485]">
                    {stat.selectedLines}/{stat.totalLines} ({pctSelected}%)
                  </span>
                </div>
                <div className="relative mt-2 h-2 w-full overflow-hidden rounded-full bg-[#1f2e29]">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-[#3a574d] transition-all"
                    style={{ width: `${pctAny}%` }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#d98c3d] to-[#f3c485] transition-all"
                    style={{ width: `${pctSelected}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#8fa49a]">
                  <span>Ada audisi/rekaman: {stat.linesWithAnyAudio}</span>
                  <span>Kosong: {stat.totalLines - stat.selectedLines}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
