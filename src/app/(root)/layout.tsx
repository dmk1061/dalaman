import type { Metadata } from "next";
import React from "react";
import HtmlShell from "@/app/components/HtmlShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://dalaman.info"),
  title: "Dalaman.info — Turquoise Coast Guide (Datça to Kaş)",
  description:
    "Your expert travel guide across Turkey's Turquoise Coast: Datça, Marmaris, Köyceğiz, Dalyan, Dalaman, Göcek, Fethiye and Kaş.",
};

export default function RootSplashLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <HtmlShell lang="en">{children}</HtmlShell>;
}
