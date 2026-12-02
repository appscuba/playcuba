"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { apps, getCategorias } from "@/lib/apps";

export default function Home() {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const categorias = getCategorias();

  const filtradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return apps.filter((app) => {
      const enCategoria = categoria === "Todas" || app.categoria === categoria;
      const enBusqueda =
        q === "" ||
        app.nombre.toLowerCase().includes(q) ||
        app.desarrollador.toLowerCase().includes(q) ||
        app.descripcionCorta.toLowerCase().includes(q) ||
        app.categoria.toLowerCase().includes(q);
      return enCategoria && enBusqueda;
    });
  }, [busqueda, categoria]);

  const destacada = apps.find((a) => a.destacado) ?? apps[0];

  return (
    <div>
      {/* Buscador */}
      <section className="rounded-2xl bg-gradient-to-r from-teal-800 to-teal-600 px-5 py-6 text-white sm:px-8">
        <h1 className="text-2xl font-black sm:text-3xl">
          Apps para Cuba, en un solo lugar
        </h1>
        <p className="mt-1 text-teal-100">
          Descarga gratis las aplicaciones de PedritoTech.
        </p>
        <input
          type="search"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar apps…"
          aria-label="Buscar apps"
          className="mt-4 w-full max-w-xl rounded-full border-0 px-4 py-3 text-slate-900 shadow outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-yellow-300"
        />
      </section>

      {/* Categorías */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categorias.map((c) => (
          <button
            key={c}
            onClick={() => setCategoria(c)}
            className={
              c === categoria
                ? "rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white"
                : "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-teal-600 hover:text-teal-700"
            }
          >
            {c}
          </button>
        ))}
      </div>

      {/* Destacada */}
      {destacada && busqueda.trim() === "" && categoria === "Todas" && (
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="grid sm:grid-cols-2">
            <div className="relative min-h-56">
              <Image
                src={destacada.imagen}
                alt={destacada.nombre}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col justify-center p-6">
              <span className="text-xs font-bold uppercase tracking-wide text-teal-700">
                Destacada
              </span>
              <h2 className="mt-1 text-2xl font-black">{destacada.nombre}</h2>
              <p className="text-sm text-slate-500">
                {destacada.desarrollador} · {destacada.categoria} ·{" "}
                {destacada.precio}
              </p>
              <p className="mt-3 text-slate-700">
                {destacada.descripcionCorta}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={`/app/${destacada.slug}`}
                  className="rounded-full bg-yellow-400 px-5 py-2.5 text-sm font-bold text-teal-950 hover:bg-yellow-300"
                >
                  Ver y descargar
                </Link>
                <span className="self-center text-sm text-slate-500">
                  Versión {destacada.version} · {destacada.tamanoApk}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cuadrícula */}
      <section className="mt-8">
        <h2 className="text-lg font-bold">
          {busqueda.trim() !== "" || categoria !== "Todas"
            ? `Resultados (${filtradas.length})`
            : "Todas las apps"}
        </h2>
        {filtradas.length === 0 ? (
          <p className="mt-3 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-slate-500">
            No encontramos ninguna app con esa búsqueda. Prueba con otra
            palabra.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtradas.map((app) => (
              <Link
                key={app.slug}
                href={`/app/${app.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-teal-600 hover:shadow-md"
              >
                <div className="flex gap-3">
                  <Image
                    src={app.icono}
                    alt={`Icono de ${app.nombre}`}
                    width={72}
                    height={72}
                    className="h-[72px] w-[72px] rounded-2xl object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-bold group-hover:text-teal-700">
                      {app.nombre}
                    </h3>
                    <p className="truncate text-sm text-slate-500">
                      {app.desarrollador}
                    </p>
                    <p className="mt-1 text-sm font-medium text-teal-700">
                      {app.precio} · {app.tamanoApk}
                    </p>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                  {app.descripcionCorta}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  {app.categoria} · v{app.version}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
