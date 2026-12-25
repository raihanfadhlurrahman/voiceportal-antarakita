import { and, desc, eq, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { audioSubmissions, dialogues, talents } from "@/db/schema";
import type { AdminSubmissionItem, SubmissionStatus } from "@/types";

export interface CreateSubmissionInput {
  dialogueId: number;
  displayName: string;
  fullName: string;
  contact: string;
  voiceNotes?: string;
  consentAgreed: boolean;
  audioUrl: string;
  fileSizeBytes: number;
  mimeType: string;
  durationSeconds?: number | null;
}

export async function createTalentAndSubmission(input: CreateSubmissionInput) {
  const db = getDb();

  // Cocokkan talent berdasarkan kontak + nama lengkap agar pengirim yang sama
  // tidak menduplikasi baris talent di rekap skripsi.
  const existingTalents = await db
    .select()
    .from(talents)
    .where(
      and(
        eq(talents.contact, input.contact.trim()),
        eq(talents.fullName, input.fullName.trim())
      )
    )
    .limit(1);

  let talentId: string;
  if (existingTalents.length > 0) {
    talentId = existingTalents[0].id;
  } else {
    const [insertedTalent] = await db
      .insert(talents)
      .values({
        displayName: input.displayName.trim(),
        fullName: input.fullName.trim(),
        contact: input.contact.trim(),
        voiceNotes: input.voiceNotes?.trim() || null,
        consentAgreed: input.consentAgreed,
      })
      .returning({ id: talents.id });
    talentId = insertedTalent.id;
  }

  const [submission] = await db
    .insert(audioSubmissions)
    .values({
      dialogueId: input.dialogueId,
      talentId,
      talentDisplayName: input.displayName.trim(),
      audioUrl: input.audioUrl,
      fileSizeBytes: input.fileSizeBytes,
      mimeType: input.mimeType,
      durationSeconds: input.durationSeconds ?? null,
      status: "audition",
    })
    .returning();

  return submission;
}

export interface AdminSubmissionFilters {
  status?: SubmissionStatus;
  characterName?: string;
  sceneNumber?: number;
}

export async function getAdminSubmissions(
  filters: AdminSubmissionFilters = {}
): Promise<AdminSubmissionItem[]> {
  const db = getDb();
  const conditions: SQL[] = [];

  if (filters.status) {
    conditions.push(eq(audioSubmissions.status, filters.status));
  }
  if (filters.characterName && filters.characterName !== "Semua") {
    conditions.push(eq(dialogues.characterName, filters.characterName));
  }
  if (filters.sceneNumber !== undefined) {
    conditions.push(eq(dialogues.sceneNumber, filters.sceneNumber));
  }

  const rows = await db
    .select({
      id: audioSubmissions.id,
      dialogueId: audioSubmissions.dialogueId,
      sceneNumber: dialogues.sceneNumber,
      sceneTitle: dialogues.sceneTitle,
      characterName: dialogues.characterName,
      lineOrder: dialogues.lineOrder,
      dialogueText: dialogues.dialogueText,
      talentId: audioSubmissions.talentId,
      talentDisplayName: audioSubmissions.talentDisplayName,
      audioUrl: audioSubmissions.audioUrl,
      fileSizeBytes: audioSubmissions.fileSizeBytes,
      mimeType: audioSubmissions.mimeType,
      durationSeconds: audioSubmissions.durationSeconds,
      status: audioSubmissions.status,
      createdAt: audioSubmissions.createdAt,
    })
    .from(audioSubmissions)
    .innerJoin(dialogues, eq(audioSubmissions.dialogueId, dialogues.id))
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(desc(audioSubmissions.createdAt));

  return rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
  }));
}

export async function updateSubmissionStatus(
  id: string,
  status: SubmissionStatus
) {
  const db = getDb();
  const [updated] = await db
    .update(audioSubmissions)
    .set({ status })
    .where(eq(audioSubmissions.id, id))
    .returning();

  return updated ?? null;
}

export async function deleteSubmissionRecord(id: string) {
  const db = getDb();
  const [deleted] = await db
    .delete(audioSubmissions)
    .where(eq(audioSubmissions.id, id))
    .returning();

  return deleted ?? null;
}
