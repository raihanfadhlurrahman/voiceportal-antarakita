import { NextResponse } from "next/server";
import { checkTalentVerificationStatus } from "@/db/queries/talents";
import { isValidEmail, isValidPhone } from "@/lib/talent-validation";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      phoneNumber?: string;
      email?: string;
    };

    if (!body.phoneNumber?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: "Masukkan Nomor HP dan Gmail yang dipakai saat mendaftar." },
        { status: 400 }
      );
    }

    if (!isValidPhone(body.phoneNumber) || !isValidEmail(body.email)) {
      return NextResponse.json(
        { error: "Format Nomor HP atau Gmail tidak valid." },
        { status: 400 }
      );
    }

    const result = await checkTalentVerificationStatus(
      body.phoneNumber,
      body.email
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error("POST /api/talents/verify-status error:", error);
    return NextResponse.json(
      { error: "Gagal mengecek status verifikasi." },
      { status: 500 }
    );
  }
}
