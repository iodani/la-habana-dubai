import type { ReactNode } from "react";

// Root layout — pass-through requerido por Next.js App Router
// html/body reales están en src/app/[locale]/layout.tsx
// next-intl middleware maneja el routing de locales
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
