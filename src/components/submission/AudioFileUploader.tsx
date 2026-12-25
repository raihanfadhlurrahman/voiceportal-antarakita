"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { isAllowedAudioExtension, isAllowedAudioMime } from "@/lib/blob";
import { ALLOWED_AUDIO_EXTENSIONS, MAX_AUDIO_SIZE_BYTES } from "@/lib/constants";

interface AudioFileUploaderProps {
  selectedFile: File | null;
  onFileSelected: (file: File | null) => void;
}

export function AudioFileUploader({
  selectedFile,
  onFileSelected,
}: AudioFileUploaderProps) {
  const [error, setError] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setError(null);
      onFileSelected(null);
      return;
    }

    const validExt = isAllowedAudioExtension(file.name);
    const validMime = file.type ? isAllowedAudioMime(file.type) : false;

    if (!validExt && !validMime) {
      setError(
        `Format file "${file.name}" tidak didukung. Gunakan file audio (${ALLOWED_AUDIO_EXTENSIONS.join(", ")}).`
      );
      e.target.value = "";
      onFileSelected(null);
      return;
    }

    if (file.size > MAX_AUDIO_SIZE_BYTES) {
      setError("Ukuran file maksimal 15 MB.");
      e.target.value = "";
      onFileSelected(null);
      return;
    }

    setError(null);
    onFileSelected(file);
  }

  return (
    <div className="space-y-2">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#344c43] bg-[#0f1715] p-6 text-center transition hover:border-[#d98c3d]/60 hover:bg-[#17231f]">
        <Upload className="h-6 w-6 text-[#d98c3d]" />
        <span className="mt-2 text-sm font-medium text-[#f3eedd]">
          {selectedFile ? selectedFile.name : "Pilih file audio dari perangkat"}
        </span>
        <span className="mt-1 text-xs text-[#8ea399]">
          Format: {ALLOWED_AUDIO_EXTENSIONS.join(", ")} (maks 15 MB)
        </span>
        {/* Sengaja tidak memakai accept="audio/*" agar file .m4a / Memo Suara di iPhone (iOS) tidak terkunci abu-abu */}
        <input type="file" onChange={handleChange} className="hidden" />
      </label>

      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/15 px-3 py-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
