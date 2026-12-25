export const CONTACT_WA_DISPLAY = "0822-2093-2005";
export const CONTACT_IG_HANDLE = "@raaa.ihan";
export const CONTACT_GMAIL = "yarvyaren@gmail.com";

export const WA_PREFILLED_MESSAGE =
  "Halo, saya ingin bertanya mengenai audisi Voice Over untuk game edukasi 'Antara Kita'. Karakter yang saya minati: [isi nama karakter]. Pertanyaan saya: ";

export const IG_DM_TEMPLATE =
  "Halo, saya ingin bertanya mengenai audisi Voice Over untuk game edukasi 'Antara Kita'. Karakter yang saya minati: [isi nama karakter]. Pertanyaan saya: ";

export const CONTACT_WA_URL = `https://wa.me/6282220932005?text=${encodeURIComponent(
  WA_PREFILLED_MESSAGE
)}`;

export const CONTACT_IG_URL =
  "https://www.instagram.com/raaa.ihan?gwpx=MXZkemRnYjQ2eWhhbg==";

const GMAIL_SUBJECT = "[Tanya Audisi VO] Game Edukasi Antara Kita";
const GMAIL_BODY = [
  "Halo,",
  "Saya ingin bertanya terkait audisi Voice Over game edukasi 'Antara Kita':",
  "",
  "Nama:",
  "Karakter yang diminati:",
  "Pertanyaan / Kendala:",
  "",
  "Terima kasih.",
].join("\n");

export const CONTACT_GMAIL_URL = `mailto:${CONTACT_GMAIL}?subject=${encodeURIComponent(
  GMAIL_SUBJECT
)}&body=${encodeURIComponent(GMAIL_BODY)}`;
