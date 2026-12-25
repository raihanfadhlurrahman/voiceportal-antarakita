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
    <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:bg-slate-100">
      <Upload className="h-6 w-6 text-slate-500" />
      <span className="mt-2 text-sm font-medium text-slate-700">
        {selectedFile ? selectedFile.name : "Pilih file audio dari perangkat"}
      </span>
      <span className="mt-1 text-xs text-slate-500">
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
