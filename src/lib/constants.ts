import type { CharacterName, SubmissionStatus } from "@/types";

export const CHARACTERS: readonly CharacterName[] = [
  "Dito",
  "Raka",
  "Fajar",
  "Mawar",
  "Budi",
  "Bu Rina",
  "Narator",
] as const;

export const SCENES = [
  { number: 0, title: "Scene 0 — Koridor & Transisi" },
  { number: 1, title: "Scene 1 — Lapangan Olahraga" },
  { number: 2, title: "Scene 2 — Grup Chat Kelas" },
  { number: 3, title: "Scene 3 — Pembagian Kelompok" },
  { number: 4, title: "Scene 4 — Dampak Bertahap" },
  { number: 5, title: "Scene 5 — Klimaks (Kantin)" },
  { number: 6, title: "Scene 6 — Closure (Kelas)" },
  { number: 7, title: "Scene 7 — Intervensi Bu Rina" },
  { number: 8, title: "Scene 8 — Epilog & Report" },
] as const;

export const SUBMISSION_STATUSES: readonly SubmissionStatus[] = [
  "audition",
  "selected",
  "rejected",
] as const;

export const MAX_AUDIO_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export const ALLOWED_AUDIO_MIME_TYPES = [
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/wave",
  "audio/mp4",
  "audio/x-m4a",
  "audio/m4a",
  "audio/aac",
  "audio/x-aac",
  "audio/ogg",
  "audio/ogg;codecs=opus",
  "audio/opus",
  "audio/webm",
  "audio/webm;codecs=opus",
  "audio/x-caf",
  "audio/caf",
  "audio/flac",
] as const;

export const ALLOWED_AUDIO_EXTENSIONS = [
  ".mp3",
  ".wav",
  ".m4a",
  ".aac",
  ".ogg",
  ".opus",
  ".webm",
  ".caf",
  ".flac",
] as const;

export const CONSENT_STATEMENT =
  "Saya menyatakan bahwa rekaman suara ini adalah suara saya sendiri dan bersedia digunakan untuk keperluan penelitian/skripsi serta pengembangan Game Edukasi 'Antara Kita' (non-komersial).";
