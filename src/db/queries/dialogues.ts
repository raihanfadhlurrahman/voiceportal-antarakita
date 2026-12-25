import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { audioSubmissions, dialogues } from "@/db/schema";
import type { PublicDialogueWithSubmissions, PublicSubmission } from "@/types";

export interface DialogueFilterParams {
  sceneNumber?: number;
  characterName?: string;
  search?: string;
}

/**
 * Mengambil daftar dialog beserta audio submission publik.
 * Sengaja TIDAK melakukan join ke tabel `talents` agar data privat
 * (nama lengkap & kontak WA/email) tidak pernah terekspos ke publik.
 */
export async function getPublicDialoguesWithSubmissions(
  filters: DialogueFilterParams = {}
): Promise<PublicDialogueWithSubmissions[]> {
  const db = getDb();
  const conditions: SQL[] = [];

  if (filters.sceneNumber !== undefined) {
    conditions.push(eq(dialogues.sceneNumber, filters.sceneNumber));
  }
  if (filters.characterName && filters.characterName !== "Semua") {
    conditions.push(eq(dialogues.characterName, filters.characterName));
  }
  if (filters.search?.trim()) {
    conditions.push(ilike(dialogues.dialogueText, `%${filters.search.trim()}%`));
  }

  const dialogueRows = await db
    .select()
    .from(dialogues)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(asc(dialogues.sceneNumber), asc(dialogues.lineOrder));

  if (dialogueRows.length === 0) {
    return [];
  }

  const submissionRows = await db
    .select({
      id: audioSubmissions.id,
      dialogueId: audioSubmissions.dialogueId,
      talentDisplayName: audioSubmissions.talentDisplayName,
      audioUrl: audioSubmissions.audioUrl,
      mimeType: audioSubmissions.mimeType,
      durationSeconds: audioSubmissions.durationSeconds,
      status: audioSubmissions.status,
      createdAt: audioSubmissions.createdAt,
    })
    .from(audioSubmissions)
    .orderBy(desc(audioSubmissions.createdAt));

  const submissionsByDialogue = new Map<number, PublicSubmission[]>();
  for (const row of submissionRows) {
    if (row.status === "rejected") continue;

    const list = submissionsByDialogue.get(row.dialogueId) ?? [];
    list.push({
      id: row.id,
      dialogueId: row.dialogueId,
      talentDisplayName: row.talentDisplayName,
      audioUrl: row.audioUrl,
      mimeType: row.mimeType,
      durationSeconds: row.durationSeconds,
      status: row.status,
      createdAt: row.createdAt.toISOString(),
    });
    submissionsByDialogue.set(row.dialogueId, list);
  }

  return dialogueRows.map((dialogue) => ({
    ...dialogue,
    submissions: submissionsByDialogue.get(dialogue.id) ?? [],
  }));
}
