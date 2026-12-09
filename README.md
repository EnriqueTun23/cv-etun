# CV Enrique Tun

Aplicación React Router en modo SPA. El build genera archivos estáticos en `build/client`, incluido `index.html`.

## Desarrollo

Usa Node.js 24:

```bash
npm ci
npm run dev
```

## Build y vista previa

```bash
npm run build
npm run start
```

La vista previa local está disponible en `http://localhost:3000`. Para publicar el sitio, sirve el contenido de `build/client` y configura las rutas para que respondan con `index.html`.

## Contenido y animaciones del portafolio

Los datos de proyectos, experiencia, formación y habilidades están centralizados en `app/data/portfolio.tsx`. La portada muestra las tres primeras empresas y las tarjetas de ingeniería y certificaciones; los demás registros se conservan en los datos.

Configura los enlaces reales en `destinations`: `github`, `linkedin`, `email` (con el prefijo `mailto:`), `cv` (ruta al PDF dentro de `public`, por ejemplo `/cv.pdf`) y `projects` (URL por título de proyecto). Mientras falte un destino, el botón muestra un aviso accesible en lugar de abrir enlaces de ejemplo.

`ParallaxBackground` usa GSAP/ScrollTrigger para las capas decorativas; Motion controla entradas e interacciones, y Auto Animate las transiciones de habilidades. Se respeta `prefers-reduced-motion`. El tema predeterminado es oscuro y la elección del visitante se guarda en `localStorage`.

Entre apartados, `SectionTransition` aporta cinco interludios distintos (portal, código, trayectoria, capas y pulso) vinculados al desplazamiento con Motion. Son decorativos y permanecen estáticos cuando el visitante prefiere movimiento reducido.

Comprueba los cambios con `npm run typecheck` y `npm run build`.

## Docker

```bash
docker build -t cv-enrique-tun .
docker run -p 3000:3000 cv-enrique-tun
```
