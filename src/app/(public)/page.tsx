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
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <h1 className="text-base font-semibold text-slate-900">
          Panduan Singkat Rekaman
        </h1>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>Cari tempat yang tenang agar minim suara latar (noise).</li>
          <li>Jaga jarak mic yang konsisten di setiap rekaman.</li>
          <li>
            Anda dapat mengunggah file audio (`.mp3`, `.wav`, `.m4a`, `.ogg`,
            `.webm`, maks 15 MB) atau merekam langsung dari browser.
          </li>
        </ul>
      </section>

      {statusNotice && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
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
