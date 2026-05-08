import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const META: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  nl: {
    title: "Melvin bij Team Rockstars",
    description:
      "Een interactieve case study, geen cv. Zo zou ik de AI Consultant-rol bij Team Rockstars IT aanpakken: een use-case funnel die versnipperde AI-initiatieven omzet in één geprioriteerde roadmap, met scherpe build/buy-keuzes en adoptie ingebakken vanaf dag 1.",
    ogDescription:
      "Interactieve case voor Team Rockstars IT: AI use-case funnel, build/buy-beslissingen, governance en adoptie.",
  },
  en: {
    title: "Melvin at Team Rockstars",
    description:
      "An interactive case study, not a CV. How I would approach the AI Consultant role at Team Rockstars IT: a use-case funnel that turns scattered AI initiatives into one prioritised roadmap, with sharp build/buy calls and adoption baked in from day one.",
    ogDescription:
      "Interactive Team Rockstars IT case: AI use-case funnel, build/buy decisions, governance and adoption.",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffe000",
};

const COOKIE_NAME = "melvin-rockstars-locale";

async function readLocaleCookie(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  if (value && (LOCALES as readonly string[]).includes(value)) {
    return value as Locale;
  }
  return DEFAULT_LOCALE;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await readLocaleCookie();
  const meta = META[locale];

  return {
    metadataBase: new URL(getSiteUrl()),
    title: meta.title,
    description: meta.description,
    applicationName: "Melvin voor Team Rockstars IT",
    authors: [{ name: "Melvin Bruhn", url: "https://www.linkedin.com/in/melvinbruhn/" }],
    openGraph: {
      title: meta.title,
      description: meta.ogDescription,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: meta.title }],
      locale: locale === "nl" ? "nl_NL" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.ogDescription,
      images: ["/opengraph-image"],
    },
    icons: {
      icon: "/icon",
      apple: "/icon",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await readLocaleCookie();
  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
