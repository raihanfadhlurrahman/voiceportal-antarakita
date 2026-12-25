"use client";

import { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { CONSENT_STATEMENT } from "@/lib/constants";

export interface TalentIdentityValues {
  displayName: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  gender: string;
  age: string;
  domicile: string;
  voiceNotes: string;
  consentAgreed: boolean;
}

export const TALENT_STORAGE_KEY = "antara_kita_talent_identity_v2";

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
      const saved = localStorage.getItem(TALENT_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as Partial<TalentIdentityValues>;
      onChange({
        ...values,
        displayName: parsed.displayName ?? "",
        fullName: parsed.fullName ?? "",
        phoneNumber: parsed.phoneNumber ?? "",
        email: parsed.email ?? "",
        gender: parsed.gender ?? "",
        age: parsed.age ?? "",
        domicile: parsed.domicile ?? "",
        voiceNotes: parsed.voiceNotes ?? "",
      });
    } catch {
      // Abaikan jika localStorage tidak valid
    }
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
        TALENT_STORAGE_KEY,
        JSON.stringify({
          displayName: next.displayName,
          fullName: next.fullName,
          phoneNumber: next.phoneNumber,
          email: next.email,
          gender: next.gender,
          age: next.age,
          domicile: next.domicile,
          voiceNotes: next.voiceNotes,
        })
      );
    } catch {
      // Abaikan error penyimpanan lokal
    }
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
            Nama Lengkap * <span className="text-[#8ea399]">(arsip skripsi)</span>
          </label>
          <Input
            required
            placeholder="Sesuai identitas resmi"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
            Nama Panggilan (Credits) *
          </label>
          <Input
            required
            placeholder="Tampil di web & credits game"
            value={values.displayName}
            onChange={(e) => updateField("displayName", e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
            Nomor HP (WhatsApp) *
          </label>
          <Input
            required
            type="tel"
            placeholder="08xxxxxxxxxx"
            value={values.phoneNumber}
            onChange={(e) => updateField("phoneNumber", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
            Alamat Gmail * <span className="text-[#8ea399]">(verifikasi)</span>
          </label>
          <Input
            required
            type="email"
            placeholder="nama@gmail.com"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
            Jenis Kelamin *
          </label>
          <select
            required
            value={values.gender}
            onChange={(e) => updateField("gender", e.target.value)}
            className="flex h-9 w-full rounded-xl border border-[#2c4039] bg-[#0f1715] px-3 py-1 text-sm text-[#f3eedd] focus:border-[#d98c3d] focus:outline-none"
          >
            <option value="">Pilih...</option>
            <option value="Laki-laki">Laki-laki</option>
            <option value="Perempuan">Perempuan</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
            Usia *
          </label>
          <Input
            required
            type="number"
            min={5}
            max={99}
            placeholder="Contoh: 20"
            value={values.age}
            onChange={(e) => updateField("age", e.target.value)}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
            Domisili *
          </label>
          <Input
            required
            placeholder="Contoh: Yogyakarta"
            value={values.domicile}
            onChange={(e) => updateField("domicile", e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-[#d7dfd9]">
          Perangkat Rekaman <span className="text-[#8ea399]">(opsional)</span>
        </label>
        <Input
          placeholder='Contoh: "Mic HP Samsung / Mic Condenser BM800"'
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
