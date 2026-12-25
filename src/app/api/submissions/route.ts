import { NextResponse } from "next/server";
import {
  AuditionVerificationError,
  createTalentAndSubmission,
  DialogueNotFoundError,
} from "@/db/queries/submissions";
import { isAllowedAudioMime, isWithinAudioSizeLimit } from "@/lib/blob";
import { isValidEmail, isValidPhone } from "@/lib/talent-validation";

interface SubmissionPayload {
  dialogueId: number;
  displayName: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  gender: string;
  age: number;
  domicile: string;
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
      !body.phoneNumber?.trim() ||
      !body.email?.trim() ||
      !body.gender?.trim() ||
      !body.domicile?.trim() ||
      typeof body.age !== "number" ||
      !Number.isFinite(body.age) ||
      body.age < 5 ||
      body.age > 99 ||
      !body.audioUrl?.trim() ||
      !body.mimeType?.trim() ||
      typeof body.fileSizeBytes !== "number"
    ) {
      return NextResponse.json(
        { error: "Mohon lengkapi seluruh kolom identitas yang wajib diisi." },
        { status: 400 }
      );
    }

    if (!isValidPhone(body.phoneNumber)) {
      return NextResponse.json(
        { error: "Format Nomor HP tidak valid (minimal 9 digit angka)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(body.email)) {
      return NextResponse.json(
        { error: "Format alamat Gmail/email tidak valid." },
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

    const result = await createTalentAndSubmission({
      dialogueId: body.dialogueId,
      displayName: body.displayName,
      fullName: body.fullName,
      phoneNumber: body.phoneNumber,
      email: body.email,
      gender: body.gender,
      age: Math.round(body.age),
      domicile: body.domicile,
      voiceNotes: body.voiceNotes,
      consentAgreed: true,
      audioUrl: body.audioUrl,
      fileSizeBytes: body.fileSizeBytes,
      mimeType: body.mimeType,
      durationSeconds: body.durationSeconds ?? null,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof AuditionVerificationError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    if (error instanceof DialogueNotFoundError) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    console.error("POST /api/submissions error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan rekaman." },
      { status: 500 }
    );
  }
}
