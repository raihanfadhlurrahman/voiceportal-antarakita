import {
  ALLOWED_AUDIO_EXTENSIONS,
  ALLOWED_AUDIO_MIME_TYPES,
  MAX_AUDIO_SIZE_BYTES,
} from "@/lib/constants";

export function isAllowedAudioMime(mimeType: string): boolean {
  const normalized = mimeType.split(";")[0].trim().toLowerCase();
  return (
    (ALLOWED_AUDIO_MIME_TYPES as readonly string[]).includes(normalized) ||
    normalized.startsWith("audio/")
  );
}

export function isAllowedAudioExtension(filename: string): boolean {
  const lower = filename.toLowerCase();
  return ALLOWED_AUDIO_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

export function inferAudioMimeFromFile(
  filename: string,
  rawMimeType?: string
): string {
  const lower = filename.toLowerCase();
  const baseMime = rawMimeType ? rawMimeType.split(";")[0].trim().toLowerCase() : "";

  if (lower.endsWith(".m4a")) return "audio/mp4";
  if (lower.endsWith(".mp3")) return "audio/mpeg";
  if (lower.endsWith(".wav")) return "audio/wav";
  if (lower.endsWith(".aac")) return "audio/aac";
  if (lower.endsWith(".ogg")) return "audio/ogg";
  if (lower.endsWith(".opus")) return "audio/opus";
  if (lower.endsWith(".webm")) return "audio/webm";
  if (lower.endsWith(".caf")) return "audio/x-caf";
  if (lower.endsWith(".flac")) return "audio/flac";

  if (baseMime && isAllowedAudioMime(baseMime)) {
    return baseMime;
  }

  return "audio/mp4";
}

export function isWithinAudioSizeLimit(bytes: number): boolean {
  return bytes > 0 && bytes <= MAX_AUDIO_SIZE_BYTES;
}

export function getExtensionFromMime(mimeType: string): string {
  const normalized = mimeType.split(";")[0].trim().toLowerCase();
  switch (normalized) {
    case "audio/mpeg":
    case "audio/mp3":
      return "mp3";
    case "audio/wav":
    case "audio/x-wav":
    case "audio/wave":
      return "wav";
    case "audio/mp4":
    case "audio/x-m4a":
    case "audio/m4a":
      return "m4a";
    case "audio/aac":
    case "audio/x-aac":
      return "aac";
    case "audio/ogg":
      return "ogg";
    case "audio/opus":
      return "opus";
    case "audio/webm":
      return "webm";
    case "audio/x-caf":
    case "audio/caf":
      return "caf";
    case "audio/flac":
      return "flac";
    default:
      return "audio";
  }
}

/**
 * Menghasilkan nama file download terstruktur untuk Admin:
 * contoh: Scene1_Fajar_Line01_Budi.mp3
 */
export function buildStructuredDownloadFilename(params: {
  sceneNumber: number;
  characterName: string;
  lineOrder: number;
  talentDisplayName: string;
  mimeType: string;
}): string {
  const sanitize = (value: string) =>
    value
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, "_")
      .replace(/^_+|_+$/g, "") || "Unknown";

  const lineStr = String(params.lineOrder).padStart(2, "0");
  const ext = getExtensionFromMime(params.mimeType);

  return `Scene${params.sceneNumber}_${sanitize(params.characterName)}_Line${lineStr}_${sanitize(params.talentDisplayName)}.${ext}`;
}
