"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TalentTable } from "@/components/admin/TalentTable";
import type { AdminTalentItem } from "@/types";

interface AdminTalentsClientProps {
  initialTalents: AdminTalentItem[];
}

export function AdminTalentsClient({
  initialTalents,
}: AdminTalentsClientProps) {
  const router = useRouter();
  const [talents, setTalents] = useState<AdminTalentItem[]>(initialTalents);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleToggleVerify(id: string, nextVerified: boolean) {
    setErrorMessage(null);
    const response = await fetch(`/api/admin/talents/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isVerified: nextVerified }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setErrorMessage(data.error ?? "Gagal mengubah status verifikasi.");
      return;
    }

    setTalents((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isVerified: nextVerified } : t))
    );
    router.refresh();
  }

  return (
    <div className="space-y-3">
      {errorMessage && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/15 px-3 py-2 text-xs text-red-300">
          {errorMessage}
        </p>
      )}
      <TalentTable talents={talents} onToggleVerify={handleToggleVerify} />
    </div>
  );
}
