import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antara Kita — Voice Over Casting & Submission Portal",
  description:
    "Portal audisi, pengumpulan rekaman dialog, dan kurasi Voice Over untuk game edukasi Antara Kita.",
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
