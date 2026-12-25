import { NextResponse } from "next/server";
import {
  createAdminDialogue,
  getAdminDialogues,
} from "@/db/queries/dialogues";
import { isAdminAuthenticated } from "@/lib/auth";
import { CHARACTERS, SCENES } from "@/lib/constants";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dialogues = await getAdminDialogues();
  return NextResponse.json({ dialogues });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      sceneNumber?: number;
      sceneTitle?: string;
      characterName?: string;
      lineOrder?: number;
      sectionLabel?: string;
      emotionDirection?: string | null;
      dialogueText?: string;
      isAuditionSample?: boolean;
    };

    if (
      typeof body.sceneNumber !== "number" ||
      !Number.isFinite(body.sceneNumber) ||
      typeof body.lineOrder !== "number" ||
      !Number.isFinite(body.lineOrder) ||
      !body.characterName ||
      !(CHARACTERS as readonly string[]).includes(body.characterName) ||
      !body.sectionLabel?.trim() ||
      !body.dialogueText?.trim()
    ) {
      return NextResponse.json(
        { error: "Mohon lengkapi scene, karakter, urutan, bagian, dan teks dialog." },
        { status: 400 }
      );
    }

    const defaultSceneTitle =
      SCENES.find((s) => s.number === body.sceneNumber)?.title ??
      `Scene ${body.sceneNumber}`;

    const created = await createAdminDialogue({
      sceneNumber: Math.round(body.sceneNumber),
      sceneTitle: body.sceneTitle?.trim() || defaultSceneTitle,
      characterName: body.characterName,
      lineOrder: Math.round(body.lineOrder),
      sectionLabel: body.sectionLabel,
      emotionDirection: body.emotionDirection ?? null,
      dialogueText: body.dialogueText,
      isAuditionSample: Boolean(body.isAuditionSample),
    });

    return NextResponse.json({ dialogue: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/dialogues error:", error);
    return NextResponse.json(
      { error: "Gagal menambah baris dialog." },
      { status: 500 }
    );
  }
}
