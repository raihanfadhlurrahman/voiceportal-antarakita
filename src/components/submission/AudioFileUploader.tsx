"use client";

import { Upload } from "lucide-react";
import { ALLOWED_AUDIO_EXTENSIONS, MAX_AUDIO_SIZE_BYTES } from "@/lib/constants";

interface AudioFileUploaderProps {
  selectedFile: File | null;
  onFileSelected: (file: File | null) => void;
}

export function AudioFileUploader({
  selectedFile,
  onFileSelected,
}: AudioFileUploaderProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      onFileSelected(null);
      return;
    }

    if (file.size > MAX_AUDIO_SIZE_BYTES) {
      alert("Ukuran file maksimal 15 MB.");
      e.target.value = "";
      onFileSelected(null);
      return;
    }

    onFileSelected(file);
  }

  return (
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#344c43] bg-[#0f1715] p-6 text-center transition hover:border-[#d98c3d]/60 hover:bg-[#17231f]">
      <Upload className="h-6 w-6 text-[#d98c3d]" />
      <span className="mt-2 text-sm font-medium text-[#f3eedd]">
        {selectedFile ? selectedFile.name : "Pilih file audio dari perangkat"}
      </span>
      <span className="mt-1 text-xs text-[#8ea399]">
        Format: {ALLOWED_AUDIO_EXTENSIONS.join(", ")} (maks 15 MB)
      </span>
      <input
        type="file"
        accept="audio/*"
        onChange={handleChange}
        className="hidden"
      />
    </label>
  );
}
