import type { Metadata } from "next";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://voiceportal-antarakita.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Antara Kita — Voice Over Casting & Submission Portal",
  description:
    "Portal audisi, pengumpulan rekaman dialog, dan kurasi Voice Over untuk game edukasi Antara Kita.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Antara Kita — Portal Voice Over",
    title: "Antara Kita — Voice Over Casting & Submission Portal",
    description:
      "Yuk ikut isi suara karakter & narator untuk game edukasi anti-bullying Antara Kita! Kenali tokoh, pilih scene, lalu rekam langsung di web.",
    images: [
      {
        url: "/images/og-classroom.jpg",
        width: 1200,
        height: 630,
        alt: "Suasana ruang kelas game edukasi Antara Kita",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Antara Kita — Voice Over Casting & Submission Portal",
    description:
      "Yuk ikut isi suara karakter & narator untuk game edukasi anti-bullying Antara Kita!",
    images: ["/images/og-classroom.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen font-sans antialiased selection:bg-[#d98c3d]/30 selection:text-[#f3eedd]">
        {children}
      </body>
    </html>
  );
}
