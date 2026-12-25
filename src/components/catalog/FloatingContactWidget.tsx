"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MessageCircle,
  X,
} from "lucide-react";
import {
  CONTACT_GMAIL,
  CONTACT_GMAIL_URL,
  CONTACT_IG_HANDLE,
  CONTACT_IG_URL,
  CONTACT_WA_DISPLAY,
  CONTACT_WA_URL,
  IG_DM_TEMPLATE,
} from "@/lib/contact";

export function FloatingContactWidget() {
  const [open, setOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<"ig" | "gmail" | null>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function copyText(key: "ig" | "gmail", value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      // Abaikan jika clipboard diblokir browser
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-5 sm:right-5">
      {open && (
        <div className="animate-dialogue-reveal game-card-frame bg-notebook-grid w-[calc(100vw-2rem)] max-w-xs overflow-hidden rounded-2xl border-2 border-[#d98c3d]/70 bg-[#131d1a]/98 text-[#f3eedd] shadow-2xl shadow-black/70 backdrop-blur-md">
          <div className="bg-ornament-strip h-1 w-full" />
          <div className="flex items-start justify-between gap-2 border-b border-[#253630] px-4 py-3">
            <div>
              <h3 className="text-sm font-bold text-[#faf6ed]">
                Ada Pertanyaan soal Audisi?
              </h3>
              <p className="mt-0.5 text-[11px] text-[#9cb0a6]">
                Hubungi admin langsung lewat salah satu kontak berikut:
              </p>
            </div>
            <button
              type="button"
              aria-label="Tutup panel kontak"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-lg p-1 text-[#8ea399] transition hover:bg-[#1e2d28] hover:text-[#faf6ed]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5 p-3.5 text-xs">
            {/* WhatsApp */}
            <a
              href={CONTACT_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2.5 transition hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-[#0a100e]">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-emerald-200">WhatsApp Admin</p>
                  <p className="text-[11px] text-emerald-300/80">
                    {CONTACT_WA_DISPLAY} • Chat otomatis
                  </p>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-emerald-300 transition-transform group-hover:translate-x-0.5" />
            </a>

            {/* Instagram */}
            <div className="rounded-xl border border-pink-500/35 bg-pink-500/10 p-2.5">
              <a
                href={CONTACT_IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-amber-500 text-white">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-bold text-pink-200">Instagram DM</p>
                    <p className="text-[11px] text-pink-200/80">
                      {CONTACT_IG_HANDLE}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-pink-200 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={() => void copyText("ig", IG_DM_TEMPLATE)}
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-pink-400/30 bg-[#0b1210]/70 px-2.5 py-1 text-[11px] font-medium text-pink-100 transition hover:bg-[#0b1210]"
              >
                {copiedKey === "ig" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Template Chat Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Salin Template Chat DM
                  </>
                )}
              </button>
            </div>

            {/* Gmail */}
            <div className="rounded-xl border border-[#d98c3d]/40 bg-[#d98c3d]/10 p-2.5">
              <a
                href={CONTACT_GMAIL_URL}
                className="group flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#d98c3d] text-[#0a100e]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-bold text-[#f3c485]">Kirim via Gmail</p>
                    <p className="text-[11px] text-[#e7d7bd]">
                      {CONTACT_GMAIL}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#f3c485] transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={() => void copyText("gmail", CONTACT_GMAIL)}
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#d98c3d]/35 bg-[#0b1210]/70 px-2.5 py-1 text-[11px] font-medium text-[#f3eedd] transition hover:bg-[#0b1210]"
              >
                {copiedKey === "gmail" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    Alamat Gmail Tersalin!
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Salin Alamat Gmail
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Bubble */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#d98c3d] bg-[#131d1a]/95 px-4 py-2.5 text-xs font-bold text-[#faf6ed] shadow-[0_10px_28px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d98c3d] hover:text-[#0a100e]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <MessageCircle className="h-4 w-4 text-[#f3c485] transition group-hover:text-[#0a100e]" />
        <span>{open ? "Tutup Bantuan" : "Bingung? Tanya Admin"}</span>
      </button>
    </div>
  );
}
