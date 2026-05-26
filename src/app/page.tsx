import { routing } from "@/i18n/routing";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

// Detecta el idioma del navegador y redirige al locale correcto
export default async function RootPage() {
  const headersList = await headers();
  const acceptLanguage = headersList.get("accept-language") ?? "";

  // Extrae el primer idioma preferido del navegador
  const preferred = acceptLanguage
    .split(",")[0]
    .split(";")[0]
    .trim()
    .substring(0, 2)
    .toLowerCase();

  // Si el idioma preferido es soportado, redirige a él
  const locale = routing.locales.includes(preferred as "en" | "es" | "ar")
    ? preferred
    : routing.defaultLocale;

  redirect(`/${locale}`);
}
