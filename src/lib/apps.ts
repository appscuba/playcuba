// Catálogo de PlayCuba.
// Para añadir una app nueva, copia una entrada, cambia sus datos y listo:
// la tienda la muestra sola en el inicio y en su ficha (/app/<slug>).
// Las descargas apuntan a MediaFire: los enlaces gratuitos abren la página
// de MediaFire con el botón de descarga (no son descarga directa).

export type AppEntry = {
  slug: string;
  nombre: string;
  desarrollador: string;
  categoria: string;
  precio: string;
  version: string;
  tamanoApk: string;
  tamanoZip: string;
  actualizada: string;
  descripcionCorta: string;
  descripcion: string;
  icono: string;
  imagen: string;
  descargaApk: string;
  descargaZip: string;
  masInfo: string;
  destacado?: boolean;
};

export const apps: AppEntry[] = [
  {
    slug: "stock",
    nombre: "Stock+",
    desarrollador: "PedritoTech",
    categoria: "Negocios",
    precio: "Gratis",
    version: "1.3.14",
    tamanoApk: "20,8 MB",
    tamanoZip: "20,2 MB",
    actualizada: "1 de diciembre de 2026",
    descripcionCorta:
      "Inventario, ventas, clientes y finanzas en una sola app, 100% offline. Para negocios en Cuba: CUP, USD, EUR y MLC.",
    descripcion:
      "Stock+ es la aplicación para gestionar tu negocio en Cuba sin depender de internet: ventas con caja, inventario por peso, compras, clientes y deudas, finanzas en CUP, USD, EUR y MLC, con PIN por roles y copias de seguridad cifradas. Funciona 100% offline, así que tus datos siempre están contigo, con o sin conexión.",
    icono: "/stockplus-icono.webp",
    imagen: "/stockplus-promo.png",
    descargaApk:
      "https://www.mediafire.com/file/wtj5mesru35gq4c/StockPlus_v1.3.14.apk/file",
    descargaZip:
      "https://www.mediafire.com/file/z6qvz1y6dx3mqga/StockPlus_v1.3.14.zip/file",
    masInfo: "https://pedritotech.cu/aplicacion-inventario-cuba/",
    destacado: true,
  },
];

export function getApp(slug: string): AppEntry | undefined {
  return apps.find((a) => a.slug === slug);
}

export function getCategorias(): string[] {
  const categorias = Array.from(new Set(apps.map((a) => a.categoria)));
  return ["Todas", ...categorias];
}
