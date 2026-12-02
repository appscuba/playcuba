import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlayCuba — Tienda de apps para Cuba",
  description:
    "PlayCuba es la tienda de aplicaciones Android de PedritoTech: descarga apps gratis, con los archivos en MediaFire.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="sticky top-0 z-10 border-b border-teal-900/10 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-xl font-black text-yellow-300">
                ▶
              </span>
              <span className="leading-tight">
                <span className="block text-xl font-black tracking-tight text-teal-800">
                  PlayCuba
                </span>
                <span className="block text-xs font-medium text-slate-500">
                  por PedritoTech
                </span>
              </span>
            </Link>
            <nav className="ml-auto flex items-center gap-4 text-sm font-medium">
              <Link href="/" className="text-teal-800 hover:text-teal-600">
                Inicio
              </Link>
              <a
                href="https://pedritotech.cu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-teal-700"
              >
                PedritoTech
              </a>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>

        <footer className="mt-10 border-t border-slate-200 bg-teal-950 text-teal-100">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm">
            <p className="text-lg font-bold text-white">PlayCuba</p>
            <p className="mt-1">
              Tienda de aplicaciones Android de PedritoTech.
            </p>
            <p className="mt-4">© 2026 PedritoTech — Pedro Martínez Figueredo</p>
            <p className="mt-1">
              <a
                href="https://pedritotech.cu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-300 hover:underline"
              >
                pedritotech.cu
              </a>
              {" · "}
              <a
                href="mailto:soporte@pedritotech.cu"
                className="text-yellow-300 hover:underline"
              >
                soporte@pedritotech.cu
              </a>
            </p>
            <p className="mt-1">
              WhatsApp +53 53274074 · Telegram @PedritoTech · Camagüey, Cuba
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
