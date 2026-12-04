import type { Metadata } from "next";
import React from "react";
import HtmlShell from "@/app/components/HtmlShell";

const verificationMeta: NonNullable<Metadata['verification']> = {
  other: {
    'msvalidate.01': '3F660018B797A6CF19CCEBA7C600BDBA',
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
    ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dalaman.info"),
  title: "Dalaman.info — Turquoise Coast Guide (Datça to Kaş)",
  description:
    "Your expert travel guide across Turkey's Turquoise Coast: Datça, Marmaris, Köyceğiz, Dalyan, Dalaman, Göcek, Fethiye and Kaş.",
  verification: verificationMeta,
};

export default function RootSplashLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <HtmlShell lang="en">{children}</HtmlShell>;
}
