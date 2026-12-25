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
    <html lang="id">
      <body className="min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
