import { and, asc, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { audioSubmissions, dialogues, talents } from "@/db/schema";
import { CHARACTERS } from "@/lib/constants";
import {
  normalizeEmail,
  normalizePhone,
  parseAllowedCharacters,
  serializeAllowedCharacters,
} from "@/lib/talent-validation";
import type {
  AdminTalentItem,
  AdminTalentSubmissionPreview,
  CharacterName,
  SubmissionStatus,
  TalentCharacterProgressSummary,
  TalentDialogueProgressEntry,
  TalentProgressResponse,
} from "@/types";

export async function getAdminTalents(): Promise<AdminTalentItem[]> {
  const db = getDb();

  const [talentRows, submissionRows] = await Promise.all([
    db.select().from(talents).orderBy(desc(talents.createdAt)),
    db
      .select({
        id: audioSubmissions.id,
        talentId: audioSubmissions.talentId,
        dialogueId: audioSubmissions.dialogueId,
        sceneNumber: dialogues.sceneNumber,
        characterName: dialogues.characterName,
        lineOrder: dialogues.lineOrder,
        dialogueText: dialogues.dialogueText,
        isAuditionSample: dialogues.isAuditionSample,
        audioUrl: audioSubmissions.audioUrl,
        fileSizeBytes: audioSubmissions.fileSizeBytes,
        mimeType: audioSubmissions.mimeType,
        durationSeconds: audioSubmissions.durationSeconds,
        status: audioSubmissions.status,
        createdAt: audioSubmissions.createdAt,
      })
      .from(audioSubmissions)
      .innerJoin(dialogues, eq(audioSubmissions.dialogueId, dialogues.id))
      .orderBy(desc(audioSubmissions.createdAt)),
  ]);

  const submissionsByTalent = new Map<string, AdminTalentSubmissionPreview[]>();
  const bytesByTalent = new Map<string, number>();

  for (const row of submissionRows) {
    const list = submissionsByTalent.get(row.talentId) ?? [];
    list.push({
      id: row.id,
      dialogueId: row.dialogueId,
      sceneNumber: row.sceneNumber,
      characterName: row.characterName,
      lineOrder: row.lineOrder,
      dialogueText: row.dialogueText,
      isAuditionSample: row.isAuditionSample,
      audioUrl: row.audioUrl,
      fileSizeBytes: row.fileSizeBytes,
      mimeType: row.mimeType,
      durationSeconds: row.durationSeconds,
      status: row.status,
      createdAt: row.createdAt.toISOString(),
    });
    submissionsByTalent.set(row.talentId, list);
    bytesByTalent.set(
      row.talentId,
      (bytesByTalent.get(row.talentId) ?? 0) + (row.fileSizeBytes || 0)
    );
  }

  return talentRows.map((row) => {
    const subs = submissionsByTalent.get(row.id) ?? [];
    return {
      id: row.id,
      displayName: row.displayName,
      fullName: row.fullName,
      phoneNumber: row.phoneNumber,
      email: row.email,
      gender: row.gender,
      age: row.age,
      domicile: row.domicile,
      contact: row.contact,
      voiceNotes: row.voiceNotes,
      consentAgreed: row.consentAgreed,
      isVerified: row.isVerified,
      verifiedAt: row.verifiedAt ? row.verifiedAt.toISOString() : null,
      allowedCharacters: parseAllowedCharacters(row.allowedCharacters),
      submissionCount: subs.length,
      totalAudioBytes: bytesByTalent.get(row.id) ?? 0,
      submissions: subs,
      createdAt: row.createdAt.toISOString(),
    };
  });
}

export async function updateTalentAdminSettings(
  id: string,
  options: {
    isVerified?: boolean;
    allowedCharacters?: CharacterName[] | null;
  }
) {
  const db = getDb();
  const patch: {
    isVerified?: boolean;
    verifiedAt?: Date | null;
    allowedCharacters?: string | null;
  } = {};

  if (typeof options.isVerified === "boolean") {
    patch.isVerified = options.isVerified;
    patch.verifiedAt = options.isVerified ? new Date() : null;
  }

  if (options.allowedCharacters !== undefined) {
    patch.allowedCharacters = serializeAllowedCharacters(
      options.allowedCharacters
    );
  }

  if (Object.keys(patch).length === 0) {
    return null;
  }

  const [updated] = await db
    .update(talents)
    .set(patch)
    .where(eq(talents.id, id))
    .returning();

  if (!updated) return null;

  return {
    ...updated,
    allowedCharacters: parseAllowedCharacters(updated.allowedCharacters),
  };
}

export async function deleteTalentAndCollectBlobs(id: string) {
  const db = getDb();
  const existingSubmissions = await db
    .select({ audioUrl: audioSubmissions.audioUrl })
    .from(audioSubmissions)
    .where(eq(audioSubmissions.talentId, id));

  const [deleted] = await db
    .delete(talents)
    .where(eq(talents.id, id))
    .returning({ id: talents.id, fullName: talents.fullName });

  if (!deleted) {
    return null;
  }

  return {
    deleted,
    audioUrls: existingSubmissions.map((item) => item.audioUrl),
  };
}

export async function checkTalentVerificationStatus(
  phoneNumber: string,
  email: string
): Promise<TalentProgressResponse> {
  const db = getDb();
  const normalizedPhone = normalizePhone(phoneNumber);
  const normalizedEmail = normalizeEmail(email);

  const rows = await db
    .select({
      id: talents.id,
      displayName: talents.displayName,
      isVerified: talents.isVerified,
      allowedCharacters: talents.allowedCharacters,
    })
    .from(talents)
    .where(
      and(
        eq(talents.phoneNumber, normalizedPhone),
        eq(talents.email, normalizedEmail)
      )
    )
    .limit(1);

  if (rows.length === 0) {
    return {
      found: false,
      verified: false,
      allowedCharacters: null,
      submissionsByDialogue: {},
      characterSummary: [],
    };
  }

  const talent = rows[0];

  const [dialogueRows, submissionRows] = await Promise.all([
    db
      .select({
        id: dialogues.id,
        characterName: dialogues.characterName,
        isAuditionSample: dialogues.isAuditionSample,
      })
      .from(dialogues)
      .orderBy(asc(dialogues.sceneNumber), asc(dialogues.lineOrder)),
    db
      .select({
        dialogueId: audioSubmissions.dialogueId,
        status: audioSubmissions.status,
        audioUrl: audioSubmissions.audioUrl,
        createdAt: audioSubmissions.createdAt,
      })
      .from(audioSubmissions)
      .where(eq(audioSubmissions.talentId, talent.id))
      .orderBy(desc(audioSubmissions.createdAt)),
  ]);

  const submissionsByDialogue: Record<number, TalentDialogueProgressEntry> = {};

  for (const sub of submissionRows) {
    const existing = submissionsByDialogue[sub.dialogueId];
    if (!existing) {
      submissionsByDialogue[sub.dialogueId] = {
        status: sub.status,
        submissionCount: 1,
        latestAudioUrl: sub.audioUrl,
        latestCreatedAt: sub.createdAt.toISOString(),
      };
    } else {
      existing.submissionCount += 1;
      // Jika salah satu rekaman pernah berstatus selected, pertahankan selected.
      if (sub.status === "selected" && existing.status !== "selected") {
        existing.status = "selected";
      }
    }
  }

  const summaryMap = new Map<CharacterName, TalentCharacterProgressSummary>();
  for (const charName of CHARACTERS) {
    summaryMap.set(charName, {
      characterName: charName,
      submittedLines: 0,
      totalLines: 0,
      selectedLines: 0,
      rejectedLines: 0,
      auditionSubmitted: 0,
      auditionTotal: 0,
    });
  }

  for (const dlg of dialogueRows) {
    const bucket = summaryMap.get(dlg.characterName as CharacterName);
    if (!bucket) continue;

    bucket.totalLines += 1;
    if (dlg.isAuditionSample) {
      bucket.auditionTotal += 1;
    }

    const entry = submissionsByDialogue[dlg.id];
    if (!entry) continue;

    const status: SubmissionStatus = entry.status;
    if (status === "rejected") {
      bucket.rejectedLines += 1;
    } else {
      bucket.submittedLines += 1;
      if (dlg.isAuditionSample) {
        bucket.auditionSubmitted += 1;
      }
      if (status === "selected") {
        bucket.selectedLines += 1;
      }
    }
  }

  return {
    found: true,
    verified: talent.isVerified,
    displayName: talent.displayName,
    allowedCharacters: parseAllowedCharacters(talent.allowedCharacters),
    submissionsByDialogue,
    characterSummary: Array.from(summaryMap.values()),
  };
}
