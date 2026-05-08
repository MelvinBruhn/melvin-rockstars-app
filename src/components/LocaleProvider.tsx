"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { DICT, type Locale, LOCALES } from "@/lib/i18n";

const COOKIE_NAME = "melvin-rockstars-locale";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (typeof DICT)[Locale];
};

const LocaleContext = createContext<Ctx | null>(null);

function setLocaleCookie(l: Locale) {
  document.cookie = `${COOKIE_NAME}=${l}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
  document.documentElement.lang = l;
}

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  // Initialised from server-read cookie → no SSR/CSR mismatch.
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((l: Locale) => {
    if (!(LOCALES as readonly string[]).includes(l)) return;
    setLocaleState(l);
    try {
      setLocaleCookie(l);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({ locale, setLocale, t: DICT[locale] }),
    [locale, setLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useT() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useT must be used inside <LocaleProvider>");
  return ctx;
}
