import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apps, getApp } from "@/lib/apps";

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export default function AppDetalle({ params }: { params: { slug: string } }) {
  const app = getApp(params.slug);
  if (!app) notFound();

  return (
    <div>
      <Link href="/" className="text-sm font-medium text-teal-700 hover:underline">
        ← Volver a la tienda
      </Link>

      <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row">
          <Image
            src={app.icono}
            alt={`Icono de ${app.nombre}`}
            width={120}
            height={120}
            className="h-[120px] w-[120px] rounded-3xl object-cover"
            priority
          />
          <div className="min-w-0">
            <h1 className="text-3xl font-black">{app.nombre}</h1>
            <p className="mt-1 text-teal-700">{app.desarrollador}</p>
            <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-600">
              <span>{app.precio}</span>
              <span>·</span>
              <span>{app.categoria}</span>
              <span>·</span>
              <span>Versión {app.version}</span>
              <span>·</span>
              <span>{app.tamanoApk}</span>
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Actualizada: {app.actualizada}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={app.descargaApk}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-teal-950 hover:bg-yellow-300"
              >
                Descargar APK ({app.tamanoApk})
              </a>
              <a
                href={app.descargaZip}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-teal-700 px-6 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50"
              >
                Descargar ZIP ({app.tamanoZip})
              </a>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Las descargas abren MediaFire. El ZIP trae la APK dentro: hay
              que descomprimirlo primero.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-bold">Acerca de esta app</h2>
          <p className="mt-2 leading-relaxed text-slate-700">
            {app.descripcion}
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-bold">Vista previa</h2>
          <div className="relative mt-3 aspect-square max-w-md overflow-hidden rounded-2xl">
            <Image
              src={app.imagen}
              alt={`${app.nombre}: vista previa`}
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          <h2 className="font-bold">Cómo instalar</h2>
          <p className="mt-1">
            Al ser una APK fuera de Play Store, Android pide permitir
            «Instalar apps desconocidas» para el navegador o el gestor de
            archivos desde el que abras el archivo. Si aparece Google Play
            Protect, toca «Instalar de todos modos»; y si Chrome avisa que el
            archivo puede ser dañino, toca «Conservar».
          </p>
        </div>

        <p className="mt-6 text-sm">
          <a
            href={app.masInfo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-teal-700 hover:underline"
          >
            Más información sobre {app.nombre} →
          </a>
        </p>
      </section>
    </div>
  );
}
