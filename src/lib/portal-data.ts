import { SEED_DIALOGUES } from "@/data/seed-dialogues";
import { getPublicDialoguesWithSubmissions } from "@/db/queries/dialogues";
import type { PublicDialogueWithSubmissions } from "@/types";

export interface PortalDialoguesResult {
  dialogues: PublicDialogueWithSubmissions[];
  statusNotice: string | null;
  isPreviewMode: boolean;
}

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
    isAuditionSample: Boolean(item.isAuditionSample),
    submissions: [],
  }));
}

export async function loadPortalDialogues(
  characterName?: string
): Promise<PortalDialoguesResult> {
  if (!process.env.DATABASE_URL) {
    const preview = buildPreviewDialogues();
    return {
      dialogues: characterName
        ? preview.filter((d) => d.characterName === characterName)
        : preview,
      isPreviewMode: true,
      statusNotice:
        "Mode pratinjau naskah: `DATABASE_URL` belum diatur. Atur `.env` lalu jalankan `npm run db:push && npm run db:seed` untuk mengaktifkan upload suara.",
    };
  }

  try {
    const dialogues = await getPublicDialoguesWithSubmissions(
      characterName ? { characterName } : undefined
    );

    if (dialogues.length === 0 && !characterName) {
      return {
        dialogues: buildPreviewDialogues(),
        isPreviewMode: true,
        statusNotice:
          "Database Neon sudah terhubung tetapi tabel dialog masih kosong. Jalankan `npm run db:seed` untuk mengisi database.",
      };
    }

    return {
      dialogues,
      isPreviewMode: false,
      statusNotice: null,
    };
  } catch (error) {
    console.error("Gagal memuat dialog dari Neon:", error);
    const preview = buildPreviewDialogues();
    return {
      dialogues: characterName
        ? preview.filter((d) => d.characterName === characterName)
        : preview,
      isPreviewMode: true,
      statusNotice:
        "Gagal terhubung ke database Neon. Menampilkan mode pratinjau naskah sementara.",
    };
  }
}
