import { and, count, desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { audioSubmissions, talents } from "@/db/schema";
import { normalizeEmail, normalizePhone } from "@/lib/talent-validation";
import type { AdminTalentItem } from "@/types";

export async function getAdminTalents(): Promise<AdminTalentItem[]> {
  const db = getDb();

  const rows = await db
    .select({
      id: talents.id,
      displayName: talents.displayName,
      fullName: talents.fullName,
      phoneNumber: talents.phoneNumber,
      email: talents.email,
      gender: talents.gender,
      age: talents.age,
      domicile: talents.domicile,
      contact: talents.contact,
      voiceNotes: talents.voiceNotes,
      consentAgreed: talents.consentAgreed,
      isVerified: talents.isVerified,
      verifiedAt: talents.verifiedAt,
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
    verifiedAt: row.verifiedAt ? row.verifiedAt.toISOString() : null,
    createdAt: row.createdAt.toISOString(),
  }));
}

export async function setTalentVerification(id: string, isVerified: boolean) {
  const db = getDb();
  const [updated] = await db
    .update(talents)
    .set({
      isVerified,
      verifiedAt: isVerified ? new Date() : null,
    })
    .where(eq(talents.id, id))
    .returning();

  return updated ?? null;
}

export async function checkTalentVerificationStatus(
  phoneNumber: string,
  email: string
) {
  const db = getDb();
  const normalizedPhone = normalizePhone(phoneNumber);
  const normalizedEmail = normalizeEmail(email);

  const rows = await db
    .select({
      id: talents.id,
      displayName: talents.displayName,
      isVerified: talents.isVerified,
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
    return { found: false, verified: false };
  }

  return {
    found: true,
    verified: rows[0].isVerified,
    displayName: rows[0].displayName,
  };
}
