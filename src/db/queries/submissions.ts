import { and, desc, eq, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { audioSubmissions, dialogues, talents } from "@/db/schema";
import {
  normalizeEmail,
  normalizePhone,
  parseAllowedCharacters,
} from "@/lib/talent-validation";
import type {
  AdminSubmissionItem,
  CharacterName,
  SubmissionStatus,
} from "@/types";

export interface CreateSubmissionInput {
  dialogueId: number;
  displayName: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  gender: string;
  age: number;
  domicile: string;
  voiceNotes?: string;
  consentAgreed: boolean;
  audioUrl: string;
  fileSizeBytes: number;
  mimeType: string;
  durationSeconds?: number | null;
}

export class AuditionVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuditionVerificationError";
  }
}

export class DialogueNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DialogueNotFoundError";
  }
}

export async function createTalentAndSubmission(input: CreateSubmissionInput) {
  const db = getDb();
  const normalizedPhone = normalizePhone(input.phoneNumber);
  const normalizedEmail = normalizeEmail(input.email);
  const combinedContact = `${normalizedPhone} • ${normalizedEmail}`;

  const [targetDialogue] = await db
    .select({
      id: dialogues.id,
      characterName: dialogues.characterName,
      isAuditionSample: dialogues.isAuditionSample,
    })
    .from(dialogues)
    .where(eq(dialogues.id, input.dialogueId))
    .limit(1);

  if (!targetDialogue) {
    throw new DialogueNotFoundError("Baris dialog tidak ditemukan.");
  }

  const existingTalents = await db
    .select()
    .from(talents)
    .where(
      and(
        eq(talents.phoneNumber, normalizedPhone),
        eq(talents.email, normalizedEmail)
      )
    )
    .limit(1);

  const existingTalent = existingTalents[0] ?? null;

  if (!targetDialogue.isAuditionSample) {
    if (!existingTalent?.isVerified) {
      throw new AuditionVerificationError(
        "Dialog penuh hanya terbuka setelah Nomor HP dan Gmail kamu diverifikasi (lolos audisi) oleh Admin. Silakan kirim 2 dialog contoh audisi terlebih dahulu."
      );
    }

    const allowed = parseAllowedCharacters(existingTalent.allowedCharacters);
    if (
      allowed &&
      !allowed.includes(targetDialogue.characterName as CharacterName)
    ) {
      throw new AuditionVerificationError(
        `Akun kamu saat ini lolos verifikasi khusus untuk karakter: ${allowed.join(
          ", "
        )}. Silakan isi karakter tersebut atau hubungi Admin bila ingin mengisi karakter lain.`
      );
    }
  }

  let talentId: string;
  let isVerified = false;

  if (existingTalent) {
    talentId = existingTalent.id;
    isVerified = existingTalent.isVerified;
    await db
      .update(talents)
      .set({
        displayName: input.displayName.trim(),
        fullName: input.fullName.trim(),
        gender: input.gender.trim(),
        age: input.age,
        domicile: input.domicile.trim(),
        contact: combinedContact,
        voiceNotes: input.voiceNotes?.trim() || existingTalent.voiceNotes,
      })
      .where(eq(talents.id, talentId));
  } else {
    const [insertedTalent] = await db
      .insert(talents)
      .values({
        displayName: input.displayName.trim(),
        fullName: input.fullName.trim(),
        phoneNumber: normalizedPhone,
        email: normalizedEmail,
        gender: input.gender.trim(),
        age: input.age,
        domicile: input.domicile.trim(),
        contact: combinedContact,
        voiceNotes: input.voiceNotes?.trim() || null,
        consentAgreed: input.consentAgreed,
        isVerified: false,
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

  return { submission, isVerified };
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
      isAuditionSample: dialogues.isAuditionSample,
      talentId: audioSubmissions.talentId,
      talentDisplayName: audioSubmissions.talentDisplayName,
      talentIsVerified: talents.isVerified,
      audioUrl: audioSubmissions.audioUrl,
      fileSizeBytes: audioSubmissions.fileSizeBytes,
      mimeType: audioSubmissions.mimeType,
      durationSeconds: audioSubmissions.durationSeconds,
      status: audioSubmissions.status,
      createdAt: audioSubmissions.createdAt,
    })
    .from(audioSubmissions)
    .innerJoin(dialogues, eq(audioSubmissions.dialogueId, dialogues.id))
    .innerJoin(talents, eq(audioSubmissions.talentId, talents.id))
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
