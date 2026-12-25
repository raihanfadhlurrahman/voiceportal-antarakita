import { NextResponse } from "next/server";
import { setTalentVerification } from "@/db/queries/talents";
import { isAdminAuthenticated } from "@/lib/auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as { isVerified?: boolean };

  if (typeof body.isVerified !== "boolean") {
    return NextResponse.json(
      { error: "Parameter isVerified tidak valid." },
      { status: 400 }
    );
  }

  const updated = await setTalentVerification(id, body.isVerified);
  if (!updated) {
    return NextResponse.json(
      { error: "Data talent tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ talent: updated });
}
