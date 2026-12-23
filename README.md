# Guías Farmacia Reig

Sitio estático de [guia.farmaciareig.net](https://guia.farmaciareig.net): guías de compra y uso de Farmacia Reig para las 8 Islas Canarias.

Construido con **Astro** (`output: "static"`). El resultado de `npm run build` se publica en `dist/` y se despliega en **GitHub Pages** con el dominio personalizado `guia.farmaciareig.net`.

## Desarrollo

```bash
npm ci
npm run dev
```

## Producción

```bash
npm ci
npm run build
npm run preview
```

## Despliegue

Cada push a `main` (y `workflow_dispatch`) ejecuta `.github/workflows/deploy-pages.yml`: instala dependencias, genera el sitio y lo publica en GitHub Pages.

- Dominio: `public/CNAME` → `guia.farmaciareig.net`
- `public/.nojekyll` evita el procesamiento Jekyll de GitHub Pages
- Google Analytics (`G-EQMSSX611L`) solo se carga si el visitante acepta las cookies analíticas

Farmacia Reig, Vecindario (Gran Canaria). Envío exclusivo a las 8 Islas Canarias.
