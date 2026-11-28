# Binomio — sitio en Next.js

Página promocional de perfumes (sin precios, stock ni carrito), con enlaces a WhatsApp e Instagram.

Stack: Next.js (App Router), React, TypeScript y Tailwind CSS v4. Pensado para desplegar en Vercel.

## Correr en tu computadora

1. Instala Node.js 20 o superior desde https://nodejs.org.
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta `npm install`.
4. Ejecuta `npm run dev` y abre http://localhost:3000.

## Desplegar en Vercel

1. Entra a https://vercel.com/new e importa el repositorio Lycan-ve/Binomio.
2. Vercel detecta Next.js automáticamente; no hay variables de entorno obligatorias.
3. (Opcional) Tras el primer deploy, define `NEXT_PUBLIC_SITE_URL` con la URL final del sitio para que las vistas previas al compartir (og:image) usen el dominio correcto.

## Archivos principales

- Página: app/page.tsx
- Encabezado del documento y metadatos: app/layout.tsx
- Estilos y animaciones: app/globals.css
- Componentes: components/ (reveal, wa-button)
- Datos de contacto: lib/site.ts
- Fotos: public/__l5e/assets-v1/ (se sirven por su ruta original)

La página conservó el diseño, las animaciones y los enlaces de la versión anterior. El proyecto ya no usa el config de Lovable ni los punteros de assets (asset.json); la versión anterior en TanStack Start queda en el historial de git.
