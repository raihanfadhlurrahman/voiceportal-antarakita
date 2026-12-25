import { NextRequest, NextResponse } from "next/server";
import { getPublicDialoguesWithSubmissions } from "@/db/queries/dialogues";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sceneParam = searchParams.get("scene");
    const characterName = searchParams.get("character") ?? undefined;
    const search = searchParams.get("search") ?? undefined;

    const sceneNumber =
      sceneParam && sceneParam !== "all" ? Number(sceneParam) : undefined;

    const dialogues = await getPublicDialoguesWithSubmissions({
      sceneNumber: Number.isFinite(sceneNumber) ? sceneNumber : undefined,
      characterName,
      search,
    });

    return NextResponse.json({ dialogues });
  } catch (error) {
    console.error("GET /api/dialogues error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data dialog." },
      { status: 500 }
    );
  }
}
