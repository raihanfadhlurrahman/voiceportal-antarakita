import { del } from "@vercel/blob";
import { NextResponse } from "next/server";
import {
  deleteSubmissionRecord,
  updateSubmissionStatus,
} from "@/db/queries/submissions";
import { isAdminAuthenticated } from "@/lib/auth";
import { SUBMISSION_STATUSES } from "@/lib/constants";
import type { SubmissionStatus } from "@/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json()) as { status?: string };

  if (
    !body.status ||
    !(SUBMISSION_STATUSES as readonly string[]).includes(body.status)
  ) {
    return NextResponse.json({ error: "Status tidak valid." }, { status: 400 });
  }

  const updated = await updateSubmissionStatus(
    id,
    body.status as SubmissionStatus
  );

  if (!updated) {
    return NextResponse.json(
      { error: "Rekaman tidak ditemukan." },
      { status: 404 }
    );
  }

  return NextResponse.json({ submission: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteSubmissionRecord(id);

  if (!deleted) {
    return NextResponse.json(
      { error: "Rekaman tidak ditemukan." },
      { status: 404 }
    );
  }

  try {
    await del(deleted.audioUrl);
  } catch (blobError) {
    console.error("Gagal menghapus file di Vercel Blob:", blobError);
  }

  return NextResponse.json({ ok: true, id: deleted.id });
}
