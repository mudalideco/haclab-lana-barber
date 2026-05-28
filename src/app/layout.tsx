import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import { CursorFollower } from "@/components/primitives/CursorFollower";
import { GrainOverlay } from "@/components/primitives/GrainOverlay";

const headingFont = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lana Barber | Premium Grooming Salon — Ntinda, Kampala",
  description:
    "Premium barber in Ntinda, Kampala — precision haircuts, creative fades & trendsetting styles by Lanah. Celebrity barber. Book via WhatsApp.",
  keywords: [
    "barber Kampala",
    "barber Ntinda",
    "Lana Barber",
    "premium haircuts Kampala",
    "fades Kampala",
    "grooming salon Uganda",
    "celebrity barber Uganda",
    "Lanah barber",
  ],
    openGraph: {
    title: "Lana Barber | Premium Grooming Salon — Ntinda, Kampala",
    description:
      "Premium grooming at Three Sisters Building, Ntinda. Precision cuts, creative fades.",
    type: "website",
    locale: "en_UG",
    siteName: "Lana Barber",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💈</text></svg>"
        />
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-body">
        <SmoothScrollProvider>
          <CursorFollower />
          <GrainOverlay opacity={0.025} />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
