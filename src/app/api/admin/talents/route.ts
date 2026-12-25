import { NextRequest, NextResponse } from "next/server";
import { getAdminTalents } from "@/db/queries/talents";
import { isAdminAuthenticated } from "@/lib/auth";
import { toCsv } from "@/lib/csv";

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const talents = await getAdminTalents();
  const format = new URL(request.url).searchParams.get("format");

  if (format === "csv") {
    const csv = toCsv(
      talents.map((t) => ({
        fullName: t.fullName,
        displayName: t.displayName,
        phoneNumber: t.phoneNumber ?? "",
        email: t.email ?? "",
        gender: t.gender ?? "",
        age: t.age ?? "",
        domicile: t.domicile ?? "",
        voiceNotes: t.voiceNotes ?? "",
        allowedCharacters: t.allowedCharacters
          ? t.allowedCharacters.join(", ")
          : "Semua Karakter",
        isVerified: t.isVerified ? "Terverifikasi (Lolos)" : "Menunggu Review",
        submissionCount: t.submissionCount,
        consentAgreed: t.consentAgreed ? "Ya" : "Tidak",
        createdAt: t.createdAt,
      })),
      [
        { key: "fullName", header: "Nama Lengkap" },
        { key: "displayName", header: "Nama Credits" },
        { key: "phoneNumber", header: "Nomor HP" },
        { key: "email", header: "Gmail" },
        { key: "gender", header: "Jenis Kelamin" },
        { key: "age", header: "Usia" },
        { key: "domicile", header: "Domisili" },
        { key: "voiceNotes", header: "Perangkat Rekaman" },
        { key: "allowedCharacters", header: "Karakter Diizinkan" },
        { key: "isVerified", header: "Status Verifikasi" },
        { key: "submissionCount", header: "Jumlah Rekaman" },
        { key: "consentAgreed", header: "Persetujuan Skripsi" },
        { key: "createdAt", header: "Tanggal Daftar" },
      ]
    );

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="talents-antara-kita.csv"',
      },
    });
  }

  return NextResponse.json({ talents });
}
