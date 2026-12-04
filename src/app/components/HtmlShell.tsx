import React from "react";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import GoogleAnalytics from "@/app/components/GoogleAnalytics";
import MicrosoftClarity from "@/app/components/MicrosoftClarity";
import CookieConsentBanner from "@/app/components/CookieConsentBanner";

const inter = Inter({
  subsets: ["latin", "cyrillic", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

const travelpayoutsDriveUrl = SITE_CONFIG.affiliates.travelpayoutsDriveScript;
const travelpayoutsDriveInlineCode = `(function () {
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab", "2");
  script.src = ${JSON.stringify(travelpayoutsDriveUrl)};
  document.head.appendChild(script);
})();`;

export default function HtmlShell({
  lang,
  children,
}: {
  lang: string;
  children: React.ReactNode;
}) {
  return (
    <html lang={lang} suppressHydrationWarning className={inter.variable}>
      <head>
        {travelpayoutsDriveUrl ? (
          <script
            data-noptimize="1"
            data-cfasync="false"
            data-wpfc-render="false"
            data-no-defer="1"
            data-cmp-ab="2"
            dangerouslySetInnerHTML={{ __html: travelpayoutsDriveInlineCode }}
          />
        ) : null}
      </head>
      <body
        className={`${inter.className} antialiased text-slate-800 bg-slate-50 selection:bg-cyan-100 selection:text-cyan-900`}
      >
        <GoogleAnalytics />
        <MicrosoftClarity />
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
