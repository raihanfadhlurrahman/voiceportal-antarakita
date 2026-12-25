import { and, eq } from "drizzle-orm";
import { SEED_DIALOGUES } from "../src/data/seed-dialogues";
import { getDb } from "../src/db";
import { dialogues } from "../src/db/schema";

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile();
  } catch {
    // Abaikan jika file .env tidak ada (mis. env sudah diset di shell)
  }
}

/**
 * Menjalankan seeder idempoten untuk seluruh dialog Game Edukasi "Antara Kita".
 * Jalankan: `npm run db:seed`
 */
async function main() {
  const db = getDb();
  console.log(`Menyemai ${SEED_DIALOGUES.length} baris dialog ke Neon...`);

  let insertedCount = 0;
  let updatedCount = 0;

  for (const item of SEED_DIALOGUES) {
    const existing = await db
      .select({ id: dialogues.id })
      .from(dialogues)
      .where(
        and(
          eq(dialogues.sceneNumber, item.sceneNumber),
          eq(dialogues.lineOrder, item.lineOrder)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(dialogues)
        .set({
          sceneTitle: item.sceneTitle,
          characterName: item.characterName,
          sectionLabel: item.sectionLabel,
          emotionDirection: item.emotionDirection ?? null,
          dialogueText: item.dialogueText,
          isAuditionSample: Boolean(item.isAuditionSample),
        })
        .where(eq(dialogues.id, existing[0].id));
      updatedCount += 1;
    } else {
      await db.insert(dialogues).values({
        ...item,
        isAuditionSample: Boolean(item.isAuditionSample),
      });
      insertedCount += 1;
    }
  }

  console.log(
    `Selesai menyemai dialog: ${insertedCount} baris ditambahkan, ${updatedCount} baris diperbarui.`
  );
}

main().catch((err) => {
  console.error("Gagal menjalankan seeder:", err);
  process.exit(1);
});
