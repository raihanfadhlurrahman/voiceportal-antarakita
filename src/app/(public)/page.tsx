import { DialogueCatalogClient } from "@/components/catalog/DialogueCatalogClient";
import { SEED_DIALOGUES } from "@/data/seed-dialogues";
import { getPublicDialoguesWithSubmissions } from "@/db/queries/dialogues";
import type { PublicDialogueWithSubmissions } from "@/types";

export const dynamic = "force-dynamic";

function buildPreviewDialogues(): PublicDialogueWithSubmissions[] {
  return SEED_DIALOGUES.map((item, index) => ({
    id: index + 1,
    sceneNumber: item.sceneNumber,
    sceneTitle: item.sceneTitle,
    characterName: item.characterName,
    lineOrder: item.lineOrder,
    sectionLabel: item.sectionLabel,
    emotionDirection: item.emotionDirection ?? null,
    dialogueText: item.dialogueText,
    submissions: [],
  }));
}

export default async function HomePage() {
  let dialogues: PublicDialogueWithSubmissions[] = [];
  let statusNotice: string | null = null;
  let isPreviewMode = false;

  if (process.env.DATABASE_URL) {
    try {
      dialogues = await getPublicDialoguesWithSubmissions();
      if (dialogues.length === 0) {
        isPreviewMode = true;
        dialogues = buildPreviewDialogues();
        statusNotice =
          "Database Neon sudah terhubung tetapi tabel dialog masih kosong. Jalankan `npm run db:seed` untuk mengisi database agar tombol upload aktif.";
      }
    } catch (error) {
      console.error("Gagal memuat dialog dari Neon:", error);
      isPreviewMode = true;
      dialogues = buildPreviewDialogues();
      statusNotice =
        "Gagal terhubung ke database Neon. Menampilkan mode pratinjau naskah (upload dinonaktifkan sementara).";
    }
  } else {
    isPreviewMode = true;
    dialogues = buildPreviewDialogues();
    statusNotice =
      "Mode pratinjau naskah: `DATABASE_URL` belum diatur. Semua dialog sudah tersedia, silakan atur `.env` lalu jalankan `npm run db:push && npm run db:seed` untuk mengaktifkan upload suara.";
  }

  return (
    <div className="space-y-6">
      {statusNotice && (
        <div className="rounded-2xl border border-[#d98c3d]/40 bg-[#d98c3d]/10 px-4 py-3 text-xs text-[#f3c485]">
          {statusNotice}
        </div>
      )}

      <DialogueCatalogClient
        initialDialogues={dialogues}
        isPreviewMode={isPreviewMode}
      />
    </div>
  );
}
