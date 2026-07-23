import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MP Tableros Eléctricos - 87 Puntos",
  description: "Base de Datos y Reportes Preventivos de Mantenimiento de Tableros Eléctricos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
