import { NextResponse } from "next/server";
import { createTalentAndSubmission } from "@/db/queries/submissions";
import { isAllowedAudioMime, isWithinAudioSizeLimit } from "@/lib/blob";

interface SubmissionPayload {
  dialogueId: number;
  displayName: string;
  fullName: string;
  contact: string;
  voiceNotes?: string;
  consentAgreed: boolean;
  audioUrl: string;
  fileSizeBytes: number;
  mimeType: string;
  durationSeconds?: number | null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<SubmissionPayload>;

    if (!body.consentAgreed) {
      return NextResponse.json(
        { error: "Persetujuan penggunaan suara untuk skripsi wajib dicentang." },
        { status: 400 }
      );
    }

    if (
      !body.dialogueId ||
      !body.displayName?.trim() ||
      !body.fullName?.trim() ||
      !body.contact?.trim() ||
      !body.audioUrl?.trim() ||
      !body.mimeType?.trim() ||
      typeof body.fileSizeBytes !== "number"
    ) {
      return NextResponse.json(
        { error: "Data pengisian belum lengkap." },
        { status: 400 }
      );
    }

    if (!isAllowedAudioMime(body.mimeType)) {
      return NextResponse.json(
        { error: "Format audio tidak didukung." },
        { status: 400 }
      );
    }

    if (!isWithinAudioSizeLimit(body.fileSizeBytes)) {
      return NextResponse.json(
        { error: "Ukuran file audio melebihi batas maksimal 15 MB." },
        { status: 400 }
      );
    }

    const submission = await createTalentAndSubmission({
      dialogueId: body.dialogueId,
      displayName: body.displayName,
      fullName: body.fullName,
      contact: body.contact,
      voiceNotes: body.voiceNotes,
      consentAgreed: true,
      audioUrl: body.audioUrl,
      fileSizeBytes: body.fileSizeBytes,
      mimeType: body.mimeType,
      durationSeconds: body.durationSeconds ?? null,
    });

    return NextResponse.json({ submission }, { status: 201 });
  } catch (error) {
    console.error("POST /api/submissions error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan rekaman." },
      { status: 500 }
    );
  }
}
