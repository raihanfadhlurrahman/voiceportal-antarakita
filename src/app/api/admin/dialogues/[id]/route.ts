import { del } from "@vercel/blob";
import { NextResponse } from "next/server";
import {
  deleteAdminDialogue,
  updateAdminDialogue,
} from "@/db/queries/dialogues";
import { isAdminAuthenticated } from "@/lib/auth";
import { CHARACTERS, SCENES } from "@/lib/constants";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "ID dialog tidak valid." }, { status: 400 });
  }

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
    body.characterName &&
    !(CHARACTERS as readonly string[]).includes(body.characterName)
  ) {
    return NextResponse.json(
      { error: "Nama karakter tidak valid." },
      { status: 400 }
    );
  }

  const nextSceneTitle =
    typeof body.sceneNumber === "number" && !body.sceneTitle
      ? SCENES.find((s) => s.number === body.sceneNumber)?.title
      : body.sceneTitle;

  const updated = await updateAdminDialogue(numericId, {
    ...body,
    sceneTitle: nextSceneTitle,
  });

  if (!updated) {
    return NextResponse.json(
      { error: "Baris dialog tidak ditemukan atau tidak ada perubahan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ dialogue: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "ID dialog tidak valid." }, { status: 400 });
  }

  const result = await deleteAdminDialogue(numericId);
  if (!result) {
    return NextResponse.json(
      { error: "Baris dialog tidak ditemukan." },
      { status: 404 }
    );
  }

  if (result.audioUrls.length > 0) {
    try {
      await del(result.audioUrls);
    } catch (blobError) {
      console.error(
        "Gagal menghapus blob saat menghapus dialog:",
        blobError
      );
    }
  }

  return NextResponse.json({ ok: true, id: result.deleted.id });
}
