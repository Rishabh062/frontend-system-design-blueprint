import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { Header } from "@/components/site/header";
import { Providers } from "@/components/site/providers";
import "./globals.css";

// JetBrains Mono (variable, SIL Open Font License), self-hosted so builds never depend on Google Fonts.
const mono = localFont({
  src: "../fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-mono-family",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Frontend Blueprint · Frontend System Design, explained simply",
    template: "%s · Frontend Blueprint",
  },
  description:
    "A free, visual course on frontend system design with Next.js and React: rendering, data, performance, security, scaling and real interview case studies.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4ebe0" },
    { media: "(prefers-color-scheme: dark)", color: "#1f1c18" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <body className="min-h-dvh">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-sheet focus:px-3 focus:py-2"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
