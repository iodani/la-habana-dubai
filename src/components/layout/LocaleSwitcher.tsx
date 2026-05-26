"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/lib/constants";
import { cn } from "@/lib/utils";

const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  ar: "عر",
};

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(next: Locale) {
    if (next === locale) return;
    // Reemplaza el segmento de locale en la URL actual
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/"));
  }

  return (
    <div className="flex items-center gap-1">
      {LOCALES.map((l) => (
        <button
          key={l}
          onClick={() => switchLocale(l)}
          className={cn(
            "text-p2 font-semibold px-2 py-0.5 rounded transition-colors",
            l === locale
              ? "text-[var(--brand-primary)]"
              : "text-[var(--grey-05)] hover:text-[var(--brand-foreground)]"
          )}
        >
          {LOCALE_LABELS[l]}
        </button>
      ))}
    </div>
  );
}
