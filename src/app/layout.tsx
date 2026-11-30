import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import { shellContent } from "@/shared/content/shell";
import { siteUrlFrom } from "@/shared/lib/payments/paymentsConfigRules";
import { QueryProvider } from "@/shared/lib/query/QueryProvider";
import "./globals.css";

// Absolute base for og:image URLs: SITE_URL, else Vercel's production domain.
// Left undefined locally, where Next.js falls back to localhost.
const siteUrl = siteUrlFrom(process.env);

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: shellContent.metadata.title,
  description: shellContent.metadata.description,
  openGraph: {
    type: "website",
    siteName: shellContent.brandName,
    locale: "en_AU",
    title: shellContent.metadata.title,
    description: shellContent.metadata.description,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={fontVariables}>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
