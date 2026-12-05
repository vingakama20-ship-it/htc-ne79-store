import type { Metadata } from "next";
// @ts-ignore - Next.js provides CSS module declarations during build/type generation.
import "./globals.css";

export const metadata: Metadata = {
  title: "HTC NE79 | سماعات Bluetooth 6.0 مع ترجمة ذكاء اصطناعي لـ 134 لغة",
  description:
    "HTC NE79 — Bluetooth 6.0، زمن استجابة أقل من 30 ms، ترجمة فورية حتى 134 لغة، وزن 3 غرام، عزل ضوضاء ENC، ومقاومة IPX5.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className="min-h-screen bg-[#090A0D] text-[#F4F6FA] antialiased">
        {children}
      </body>
    </html>
  );
}