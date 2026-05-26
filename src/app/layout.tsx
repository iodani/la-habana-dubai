// Root layout — requerido por Next.js App Router
// El layout real con estilos está en src/app/[locale]/layout.tsx
// next-intl middleware maneja el routing de locales
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
