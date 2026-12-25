import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { audioSubmissions, dialogues } from "@/db/schema";
import { CHARACTERS, SCENES } from "@/lib/constants";
import type {
  AdminDialogueItem,
  DialogueProgressStat,
  PublicDialogueWithSubmissions,
  PublicSubmission,
} from "@/types";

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

export async function getAdminDialogues(): Promise<AdminDialogueItem[]> {
  const db = getDb();
  return db
    .select()
    .from(dialogues)
    .orderBy(asc(dialogues.sceneNumber), asc(dialogues.lineOrder));
}

export async function createAdminDialogue(input: {
  sceneNumber: number;
  sceneTitle: string;
  characterName: string;
  lineOrder: number;
  sectionLabel: string;
  emotionDirection?: string | null;
  dialogueText: string;
  isAuditionSample: boolean;
}): Promise<AdminDialogueItem> {
  const db = getDb();
  const [inserted] = await db
    .insert(dialogues)
    .values({
      sceneNumber: input.sceneNumber,
      sceneTitle: input.sceneTitle.trim(),
      characterName: input.characterName.trim(),
      lineOrder: input.lineOrder,
      sectionLabel: input.sectionLabel.trim(),
      emotionDirection: input.emotionDirection?.trim() || null,
      dialogueText: input.dialogueText.trim(),
      isAuditionSample: input.isAuditionSample,
    })
    .returning();

  return inserted;
}

export async function updateAdminDialogue(
  id: number,
  input: Partial<{
    sceneNumber: number;
    sceneTitle: string;
    characterName: string;
    lineOrder: number;
    sectionLabel: string;
    emotionDirection: string | null;
    dialogueText: string;
    isAuditionSample: boolean;
  }>
): Promise<AdminDialogueItem | null> {
  const db = getDb();
  const patch: Record<string, unknown> = {};

  if (typeof input.sceneNumber === "number") patch.sceneNumber = input.sceneNumber;
  if (typeof input.sceneTitle === "string") patch.sceneTitle = input.sceneTitle.trim();
  if (typeof input.characterName === "string") patch.characterName = input.characterName.trim();
  if (typeof input.lineOrder === "number") patch.lineOrder = input.lineOrder;
  if (typeof input.sectionLabel === "string") patch.sectionLabel = input.sectionLabel.trim();
  if (input.emotionDirection !== undefined) {
    patch.emotionDirection = input.emotionDirection?.trim() || null;
  }
  if (typeof input.dialogueText === "string") patch.dialogueText = input.dialogueText.trim();
  if (typeof input.isAuditionSample === "boolean") patch.isAuditionSample = input.isAuditionSample;

  if (Object.keys(patch).length === 0) return null;

  const [updated] = await db
    .update(dialogues)
    .set(patch)
    .where(eq(dialogues.id, id))
    .returning();

  return updated ?? null;
}

export async function deleteAdminDialogue(id: number) {
  const db = getDb();
  const existingSubmissions = await db
    .select({ audioUrl: audioSubmissions.audioUrl })
    .from(audioSubmissions)
    .where(eq(audioSubmissions.dialogueId, id));

  const [deleted] = await db
    .delete(dialogues)
    .where(eq(dialogues.id, id))
    .returning({ id: dialogues.id });

  if (!deleted) return null;
  return {
    deleted,
    audioUrls: existingSubmissions.map((item) => item.audioUrl),
  };
}

export async function getProductionProgressStats(): Promise<{
  totalDialogues: number;
  selectedDialoguesCount: number;
  byCharacter: DialogueProgressStat[];
  byScene: DialogueProgressStat[];
  missingDialogueIds: number[];
}> {
  const db = getDb();
  const [dialogueRows, submissionRows] = await Promise.all([
    db
      .select({
        id: dialogues.id,
        sceneNumber: dialogues.sceneNumber,
        sceneTitle: dialogues.sceneTitle,
        characterName: dialogues.characterName,
      })
      .from(dialogues)
      .orderBy(asc(dialogues.sceneNumber), asc(dialogues.lineOrder)),
    db
      .select({
        dialogueId: audioSubmissions.dialogueId,
        status: audioSubmissions.status,
      })
      .from(audioSubmissions),
  ]);

  const selectedIds = new Set<number>();
  const anyAudioIds = new Set<number>();
  for (const sub of submissionRows) {
    if (sub.status === "rejected") continue;
    anyAudioIds.add(sub.dialogueId);
    if (sub.status === "selected") {
      selectedIds.add(sub.dialogueId);
    }
  }

  const charStats = new Map<string, DialogueProgressStat>();
  for (const charName of CHARACTERS) {
    charStats.set(charName, {
      key: charName,
      label: charName,
      totalLines: 0,
      selectedLines: 0,
      linesWithAnyAudio: 0,
    });
  }

  const sceneStats = new Map<number, DialogueProgressStat>();
  for (const sc of SCENES) {
    sceneStats.set(sc.number, {
      key: String(sc.number),
      label: sc.title,
      totalLines: 0,
      selectedLines: 0,
      linesWithAnyAudio: 0,
    });
  }

  const missingDialogueIds: number[] = [];

  for (const dlg of dialogueRows) {
    const isSelected = selectedIds.has(dlg.id);
    const hasAudio = anyAudioIds.has(dlg.id);
    if (!isSelected) {
      missingDialogueIds.push(dlg.id);
    }

    const cStat = charStats.get(dlg.characterName) ?? {
      key: dlg.characterName,
      label: dlg.characterName,
      totalLines: 0,
      selectedLines: 0,
      linesWithAnyAudio: 0,
    };
    cStat.totalLines += 1;
    if (isSelected) cStat.selectedLines += 1;
    if (hasAudio) cStat.linesWithAnyAudio += 1;
    charStats.set(dlg.characterName, cStat);

    const sStat = sceneStats.get(dlg.sceneNumber) ?? {
      key: String(dlg.sceneNumber),
      label: dlg.sceneTitle,
      totalLines: 0,
      selectedLines: 0,
      linesWithAnyAudio: 0,
    };
    sStat.totalLines += 1;
    if (isSelected) sStat.selectedLines += 1;
    if (hasAudio) sStat.linesWithAnyAudio += 1;
    sceneStats.set(dlg.sceneNumber, sStat);
  }

  return {
    totalDialogues: dialogueRows.length,
    selectedDialoguesCount: selectedIds.size,
    byCharacter: Array.from(charStats.values()),
    byScene: Array.from(sceneStats.values()),
    missingDialogueIds,
  };
}
