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
    title: "Melvin bij bol",
    description:
      "Een interactieve case study, geen cv. Zo zou ik de Product Manager AI Efficiency-rol bij bol aanpakken: een herontworpen catalogusworkflow, guardrails en meetbare uitkomsten — zonder AI-theater.",
    ogDescription:
      "Interactieve case voor bol: workflow-herontwerp, agent-specificatie, guardrails en resultaatgerichte metrics.",
  },
  en: {
    title: "Melvin at bol",
    description:
      "An interactive case study, not a CV. How I would approach Product Manager AI Efficiency at bol: a redesigned catalog-quality workflow, guardrails, and outcome metrics — not AI theater.",
    ogDescription:
      "Interactive bol case: workflow redesign, agent specification, guardrails, and concrete outcomes.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0000a4",
};

const COOKIE_NAME = "melvin-bol-locale";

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
    applicationName: "Melvin voor bol",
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
