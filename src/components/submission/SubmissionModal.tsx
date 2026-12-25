"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { uploadPresigned } from "@vercel/blob/client";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getExtensionFromMime,
  inferAudioMimeFromFile,
} from "@/lib/blob";
import { AudioFileUploader } from "@/components/submission/AudioFileUploader";
import { VoiceRecorder } from "@/components/submission/VoiceRecorder";
import {
  TalentIdentityForm,
  type TalentIdentityValues,
} from "@/components/submission/TalentIdentityForm";
import type { PublicDialogueWithSubmissions } from "@/types";

interface SubmissionModalProps {
  dialogue: PublicDialogueWithSubmissions;
  onClose: () => void;
  onSuccess?: () => void;
}

export function SubmissionModal({
  dialogue,
  onClose,
  onSuccess,
}: SubmissionModalProps) {
  const [tab, setTab] = useState<"upload" | "record">("upload");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [durationSeconds, setDurationSeconds] = useState<number | null>(null);
  const [identity, setIdentity] = useState<TalentIdentityValues>({
    displayName: "",
    fullName: "",
    phoneNumber: "",
    email: "",
    gender: "",
    age: "",
    domicile: "",
    voiceNotes: "",
    consentAgreed: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!audioFile) {
      setErrorMessage("Silakan pilih file audio atau rekam suara terlebih dahulu.");
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const resolvedMime = inferAudioMimeFromFile(
        audioFile.name,
        audioFile.type
      );
      const hasKnownExtension = /\.[a-z0-9]{2,5}$/i.test(audioFile.name);
      const uploadPath = hasKnownExtension
        ? audioFile.name
        : `${audioFile.name}.${getExtensionFromMime(resolvedMime)}`;

      const blob = await uploadPresigned(uploadPath, audioFile, {
        access: "public",
        handleUploadUrl: "/api/blob/upload",
        contentType: resolvedMime,
      });

      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dialogueId: dialogue.id,
          displayName: identity.displayName,
          fullName: identity.fullName,
          phoneNumber: identity.phoneNumber,
          email: identity.email,
          gender: identity.gender,
          age: Number(identity.age),
          domicile: identity.domicile,
          voiceNotes: identity.voiceNotes,
          consentAgreed: identity.consentAgreed,
          audioUrl: blob.url,
          fileSizeBytes: audioFile.size,
          mimeType: resolvedMime,
          durationSeconds,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "Gagal mengirim rekaman.");
      }

      onSuccess?.();
      onClose();
    } catch (err) {
      setErrorMessage((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-dialogue-reveal max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-[#d98c3d]/50 bg-[#141e1b] p-5 text-[#f3eedd] shadow-2xl shadow-black/60">
        <div className="flex items-start justify-between gap-2 border-b border-[#253630] pb-3">
          <div>
            <h2 className="text-base font-bold text-[#faf6ed]">
              Kirim Audio — {dialogue.characterName} (Scene {dialogue.sceneNumber})
            </h2>
            <p className="mt-0.5 text-xs text-[#9cb0a6]">
              &ldquo;{dialogue.dialogueText}&rdquo;
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1 text-[#8ea399] transition hover:bg-[#1f2e29] hover:text-[#faf6ed]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#253630] bg-[#0f1715] p-1">
            <button
              type="button"
              onClick={() => {
                setTab("upload");
                setAudioFile(null);
                setDurationSeconds(null);
              }}
              className={`cursor-pointer rounded-lg py-1.5 text-xs font-medium transition ${
                tab === "upload"
                  ? "bg-[#d98c3d] font-semibold text-[#0d1412]"
                  : "text-[#9cb0a6] hover:text-[#f3eedd]"
              }`}
            >
              Upload File
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("record");
                setAudioFile(null);
                setDurationSeconds(null);
              }}
              className={`cursor-pointer rounded-lg py-1.5 text-xs font-medium transition ${
                tab === "record"
                  ? "bg-[#d98c3d] font-semibold text-[#0d1412]"
                  : "text-[#9cb0a6] hover:text-[#f3eedd]"
              }`}
            >
              Rekam Langsung
            </button>
          </div>

          {tab === "upload" ? (
            <AudioFileUploader
              selectedFile={audioFile}
              onFileSelected={(file) => {
                setAudioFile(file);
                setDurationSeconds(null);
              }}
            />
          ) : (
            <VoiceRecorder
              onRecordingReady={(file, duration) => {
                setAudioFile(file);
                setDurationSeconds(duration);
              }}
            />
          )}

          <TalentIdentityForm values={identity} onChange={setIdentity} />

          {errorMessage && (
            <p className="rounded-lg border border-red-500/40 bg-red-500/15 px-3 py-2 text-xs text-red-300">
              {errorMessage}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Mengirim..." : "Kirim Rekaman"}
            </Button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
