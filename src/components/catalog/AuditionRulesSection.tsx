"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Award,
  CalendarClock,
  CheckCircle2,
  FileText,
  Mic,
  VolumeX,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CONTACT_GMAIL,
  CONTACT_GMAIL_URL,
  CONTACT_IG_HANDLE,
  CONTACT_IG_URL,
  CONTACT_WA_DISPLAY,
  CONTACT_WA_URL,
} from "@/lib/contact";

export function AuditionRulesSection() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <section className="game-card-frame bg-notebook-grid animate-fade-up rounded-2xl border-2 border-[#d98c3d]/45 bg-[#131d1a]/95 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d98c3d] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#0a100e]">
                <CalendarClock className="h-3.5 w-3.5" />
                Tenggat: 5 Januari
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5e8e73]/50 bg-[#5e8e73]/15 px-3 py-0.5 text-[11px] font-semibold text-[#9ed9b6]">
                <Award className="h-3.5 w-3.5" />
                Kesempatan Hadiah &amp; Credits Game
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3b729f]/50 bg-[#3b729f]/15 px-3 py-0.5 text-[11px] font-semibold text-[#8fc4ee]">
                <VolumeX className="h-3.5 w-3.5" />
                Wajib Bersih (Noiseless)
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#d7dfd9]">
              <strong className="text-[#faf6ed]">Tahap Audisi Awal:</strong>{" "}
              Kamu boleh mendaftar untuk <strong>1 tokoh karakter saja</strong>{" "}
              dan cukup kirim <strong>2 dialog contoh</strong> terlebih dahulu.
              Jika Nomor HP &amp; Gmail kamu lolos verifikasi Admin, kamu dapat
              melanjutkan ke dialog penuh.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="shrink-0 border-[#d98c3d]/60 text-[#f3c485] hover:bg-[#d98c3d] hover:text-[#0a100e]"
          >
            <FileText className="h-3.5 w-3.5" />
            Baca Ketentuan Lengkap
          </Button>
        </div>
      </section>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div className="animate-dialogue-reveal game-card-frame bg-notebook-grid max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-[#d98c3d]/60 bg-[#131d1a] p-5 text-[#f3eedd] sm:p-6">
              <div className="flex items-start justify-between gap-3 border-b border-[#263932] pb-3">
                <div>
                  <h2 className="text-lg font-bold text-[#faf6ed]">
                    Ketentuan &amp; Aturan Audisi Voice Over
                  </h2>
                  <p className="mt-0.5 text-xs text-[#9cb0a6]">
                    Game Edukasi Anti-Bullying &ldquo;Antara Kita&rdquo; — Batas
                    Pengumpulan: 5 Januari
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="cursor-pointer rounded-lg p-1 text-[#8ea399] hover:bg-[#1e2d28] hover:text-[#faf6ed]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4 text-xs leading-relaxed text-[#d7dfd9]">
                <div className="rounded-xl border border-[#283b34] bg-[#0b1210]/90 p-3.5">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#f3c485]">
                    <VolumeX className="h-4 w-4" />
                    1. Ketentuan Teknis Audio (Wajib)
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Harus Noiseless (Bersih):</strong> Tidak boleh ada
                      suara lain selain suara dialog (bebas kipas angin, AC, TV,
                      kendaraan, suara ketukan, dan tanpa musik latar/BGM).
                    </li>
                    <li>
                      <strong>Jeda Awal &amp; Akhir:</strong> Beri jeda hening
                      sekitar 0,5–1 detik sebelum mulai bicara dan sesudah
                      selesai agar kata tidak terpotong.
                    </li>
                    <li>
                      <strong>Suara Natural &amp; Stabil:</strong> Jaga jarak
                      mikrofon konsisten (±15–20 cm), tidak pecah/clipping, dan
                      tanpa efek echo/voice changer.
                    </li>
                    <li>
                      <strong>Format File:</strong> Upload `.mp3`, `.wav`,
                      `.m4a`, `.ogg`, `.webm` (maks 15 MB) atau rekam langsung
                      lewat browser.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#283b34] bg-[#0b1210]/90 p-3.5">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#f3c485]">
                    <Mic className="h-4 w-4" />
                    2. Ketentuan Akting &amp; Alur Audisi 2 Tahap
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Boleh 1 Tokoh Saja:</strong> Kamu tidak wajib
                      mengisi semua karakter—cukup pilih karakter yang paling
                      cocok dengan suaramu.
                    </li>
                    <li>
                      <strong>Tahap 1 (Audisi Awal):</strong> Kirim terlebih
                      dahulu <strong>2 dialog contoh</strong> yang di-highlight
                      pada halaman karakter pilihanmu.
                    </li>
                    <li>
                      <strong>Tahap 2 (Verifikasi &amp; Dialog Penuh):</strong>{" "}
                      Admin akan mendengarkan kiriman contohmu. Jika{" "}
                      <strong>Nomor HP &amp; Gmail</strong> kamu terverifikasi
                      (lolos), kamu berhak lanjut mengisi seluruh dialog penuh
                      atau karakter lainnya.
                    </li>
                    <li>
                      <strong>Artikulasi Jelas:</strong> Target pemain adalah
                      siswa SD kelas IV–VI, gunakan intonasi natural, ekspresif,
                      dan mudah dipahami.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#283b34] bg-[#0b1210]/90 p-3.5">
                  <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#f3c485]">
                    <CheckCircle2 className="h-4 w-4" />
                    3. Tenggat, Hadiah, &amp; Hak Penggunaan
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Tenggat Pengumpulan:</strong> Paling lambat{" "}
                      <strong>5 Januari</strong>.
                    </li>
                    <li>
                      <strong>Hadiah &amp; Credits:</strong> Pengisi suara yang
                      terpilih berkesempatan mendapatkan{" "}
                      <strong>hadiah apresiasi</strong> serta pencantuman nama
                      di <strong>Credits game &amp; dokumentasi Skripsi</strong>.
                    </li>
                    <li>
                      <strong>Keaslian Suara:</strong> Rekaman wajib suara asli
                      pribadi (bukan suara AI maupun mengambil suara orang lain)
                      dan bersedia dihubungi via WhatsApp/Gmail bila terpilih
                      untuk koordinasi kelengkapan dialog atau retake.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#d98c3d]/40 bg-[#d98c3d]/10 p-3.5">
                  <h3 className="text-sm font-bold text-[#f3c485]">
                    Butuh Bantuan / Ada Pertanyaan?
                  </h3>
                  <p className="mt-1 text-xs text-[#d7dfd9]">
                    Silakan hubungi admin langsung jika ada kendala rekaman atau
                    pertanyaan seputar karakter:
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a
                      href={CONTACT_WA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
                    >
                      WhatsApp: {CONTACT_WA_DISPLAY}
                    </a>
                    <a
                      href={CONTACT_IG_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-pink-500/40 bg-pink-500/15 px-2.5 py-1 text-[11px] font-semibold text-pink-200 hover:bg-pink-500/25"
                    >
                      Instagram: {CONTACT_IG_HANDLE}
                    </a>
                    <a
                      href={CONTACT_GMAIL_URL}
                      className="rounded-lg border border-[#d98c3d]/45 bg-[#d98c3d]/15 px-2.5 py-1 text-[11px] font-semibold text-[#f3c485] hover:bg-[#d98c3d]/25"
                    >
                      Gmail: {CONTACT_GMAIL}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex justify-end">
                <Button type="button" onClick={() => setOpen(false)}>
                  Saya Mengerti
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
