# PlayCuba

Tienda web de aplicaciones Android de PedritoTech, estilo Play Store.
Las apps se guardan en MediaFire y la tienda solo enlaza a sus descargas.
Desplegada en https://playcuba.vercel.app

## Desarrollo

```bash
npm run dev
```

Abre http://localhost:3000

## Cómo añadir una app nueva

1. Sube la APK y el ZIP a la carpeta de la app en MediaFire y copia sus
   enlaces para compartir («Anyone with a link can access»).
2. Añade una entrada al catálogo en `src/lib/apps.ts` (copia la de Stock+
   y cambia slug, nombre, versión, tamaños, descripción, enlaces e imagen).
3. Pon el icono y la imagen de la app en `public/` y apunta a ellos en la
   entrada (`icono` e `imagen`).
4. Haz push a `main`: Vercel despliega solo.

La ficha de la app queda en `/app/<slug>`.

## Despliegue

Proyecto Vercel «playcuba» (equipo appscubagmailcom's projects), con el
repositorio https://github.com/appscuba/playcuba. Sin variables de entorno.

© 2026 PedritoTech — Pedro Martínez Figueredo — https://pedritotech.cu
