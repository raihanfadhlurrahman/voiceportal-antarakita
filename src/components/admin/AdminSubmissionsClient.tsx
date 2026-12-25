"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SubmissionTable } from "@/components/admin/SubmissionTable";
import type { AdminSubmissionItem, SubmissionStatus } from "@/types";

interface AdminSubmissionsClientProps {
  initialItems: AdminSubmissionItem[];
}

export function AdminSubmissionsClient({
  initialItems,
}: AdminSubmissionsClientProps) {
  const router = useRouter();
  const [items, setItems] = useState<AdminSubmissionItem[]>(initialItems);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleStatusChange(id: string, status: SubmissionStatus) {
    setErrorMessage(null);
    const response = await fetch(`/api/admin/submissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal memperbarui status rekaman.");
      return;
    }

    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (
      !window.confirm(
        "Hapus rekaman audio ini secara permanen dari Neon dan Vercel Blob?"
      )
    ) {
      return;
    }

    setErrorMessage(null);
    const response = await fetch(`/api/admin/submissions/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal menghapus rekaman.");
      return;
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
    router.refresh();
  }

  return (
    <div className="space-y-3">
      {errorMessage && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-600">
          {errorMessage}
        </p>
      )}
      <SubmissionTable
        items={items}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />
    </div>
  );
}
