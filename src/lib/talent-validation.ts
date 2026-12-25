import { CHARACTERS } from "@/lib/constants";
import type { CharacterName } from "@/types";

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("62")) {
    return `0${digits.slice(2)}`;
  }
  return digits;
}

export function toWhatsAppPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("62")) {
    return digits;
  }
  return `62${digits}`;
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidPhone(raw: string): boolean {
  const normalized = normalizePhone(raw);
  return normalized.length >= 9 && normalized.length <= 15;
}

export function isValidEmail(raw: string): boolean {
  const normalized = normalizeEmail(raw);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}

export function parseAllowedCharacters(
  raw: string | null | undefined
): CharacterName[] | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const valid = parsed.filter((item): item is CharacterName =>
      (CHARACTERS as readonly string[]).includes(String(item))
    );
    return valid.length > 0 ? valid : null;
  } catch {
    return null;
  }
}

export function serializeAllowedCharacters(
  chars: CharacterName[] | null | undefined
): string | null {
  if (!chars || chars.length === 0) return null;
  const uniqueValid = Array.from(
    new Set(
      chars.filter((item): item is CharacterName =>
        (CHARACTERS as readonly string[]).includes(item)
      )
    )
  );
  if (uniqueValid.length === 0 || uniqueValid.length >= CHARACTERS.length) {
    return null;
  }
  return JSON.stringify(uniqueValid);
}
