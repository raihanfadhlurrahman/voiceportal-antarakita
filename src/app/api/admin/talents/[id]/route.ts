import { del } from "@vercel/blob";
import { NextResponse } from "next/server";
import {
  deleteTalentAndCollectBlobs,
  updateTalentAdminSettings,
} from "@/db/queries/talents";
import { isAdminAuthenticated } from "@/lib/auth";
import type { CharacterName } from "@/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as {
    isVerified?: boolean;
    allowedCharacters?: CharacterName[] | null;
  };

  if (
    typeof body.isVerified !== "boolean" &&
    body.allowedCharacters === undefined
  ) {
    return NextResponse.json(
      { error: "Tidak ada perubahan yang dikirim." },
      { status: 400 }
    );
  }

  const updated = await updateTalentAdminSettings(id, {
    isVerified: body.isVerified,
    allowedCharacters: body.allowedCharacters,
  });

  if (!updated) {
    return NextResponse.json(
      { error: "Data talent tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ talent: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const result = await deleteTalentAndCollectBlobs(id);

  if (!result) {
    return NextResponse.json(
      { error: "Data talent tidak ditemukan." },
      { status: 404 }
    );
  }

  if (result.audioUrls.length > 0) {
    try {
      await del(result.audioUrls);
    } catch (blobError) {
      console.error(
        "Gagal menghapus sebagian file audio di Vercel Blob saat hapus talent:",
        blobError
      );
    }
  }

  return NextResponse.json({
    ok: true,
    id: result.deleted.id,
    deletedBlobCount: result.audioUrls.length,
  });
}
