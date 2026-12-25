import { count, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { audioSubmissions, talents } from "@/db/schema";
import type { AdminTalentItem } from "@/types";

export async function getAdminTalents(): Promise<AdminTalentItem[]> {
  const db = getDb();

  const rows = await db
    .select({
      id: talents.id,
      displayName: talents.displayName,
      fullName: talents.fullName,
      contact: talents.contact,
      voiceNotes: talents.voiceNotes,
      consentAgreed: talents.consentAgreed,
      submissionCount: count(audioSubmissions.id),
      createdAt: talents.createdAt,
    })
    .from(talents)
    .leftJoin(audioSubmissions, eq(talents.id, audioSubmissions.talentId))
    .groupBy(talents.id)
    .orderBy(desc(talents.createdAt));

  return rows.map((row) => ({
    ...row,
    submissionCount: Number(row.submissionCount),
    createdAt: row.createdAt.toISOString(),
  }));
}
