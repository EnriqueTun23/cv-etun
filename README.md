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

## Docker

```bash
docker build -t cv-enrique-tun .
docker run -p 3000:3000 cv-enrique-tun
```
