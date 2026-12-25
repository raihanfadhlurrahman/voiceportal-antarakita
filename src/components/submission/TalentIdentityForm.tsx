"use client";

import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { CONSENT_STATEMENT } from "@/lib/constants";

export interface TalentIdentityValues {
  displayName: string;
  fullName: string;
  contact: string;
  voiceNotes: string;
  consentAgreed: boolean;
}

const STORAGE_KEY = "antara_kita_talent_identity";

interface TalentIdentityFormProps {
  values: TalentIdentityValues;
  onChange: (next: TalentIdentityValues) => void;
}

export function TalentIdentityForm({
  values,
  onChange,
}: TalentIdentityFormProps) {
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as Partial<TalentIdentityValues>;
      onChange({
        ...values,
        displayName: parsed.displayName ?? "",
        fullName: parsed.fullName ?? "",
        contact: parsed.contact ?? "",
        voiceNotes: parsed.voiceNotes ?? "",
      });
    } catch {
      // Abaikan jika localStorage tidak valid
    }
    // Jalankan sekali saat modal dibuka
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateField<K extends keyof TalentIdentityValues>(
    key: K,
    value: TalentIdentityValues[K]
  ) {
    const next = { ...values, [key]: value };
    onChange(next);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          displayName: next.displayName,
          fullName: next.fullName,
          contact: next.contact,
          voiceNotes: next.voiceNotes,
        })
      );
    } catch {
      // Abaikan error penyimpanan lokal
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
          Nama Panggilan / Nama Credits *
        </label>
        <Input
          required
          placeholder="Tampil publik di web & credits game"
          value={values.displayName}
          onChange={(e) => updateField("displayName", e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
          Nama Lengkap * <span className="text-[#8ea399]">(khusus arsip skripsi)</span>
        </label>
        <Input
          required
          placeholder="Nama lengkap sesuai identitas"
          value={values.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
          Kontak WhatsApp / Email * <span className="text-[#8ea399]">(privat untuk Admin)</span>
        </label>
        <Input
          required
          placeholder="08xxxxxxxxxx atau email@contoh.com"
          value={values.contact}
          onChange={(e) => updateField("contact", e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
          Catatan Suara / Perangkat <span className="text-[#8ea399]">(opsional)</span>
        </label>
        <Input
          placeholder='Misal: "Suara anak laki-laki / HP Realme"'
          value={values.voiceNotes}
          onChange={(e) => updateField("voiceNotes", e.target.value)}
        />
      </div>

      <label className="flex items-start gap-2.5 rounded-xl border border-[#2a3c35] bg-[#0f1715] p-3 text-xs leading-relaxed text-[#c7d3cd]">
        <input
          type="checkbox"
          required
          checked={values.consentAgreed}
          onChange={(e) => updateField("consentAgreed", e.target.checked)}
          className="mt-0.5 accent-[#d98c3d]"
        />
        <span>{CONSENT_STATEMENT}</span>
      </label>
    </div>
  );
}
