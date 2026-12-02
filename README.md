# Blue Travel · Landing (Angular 21 + Tailwind CSS 4)

Sitio de **Blue Travel** (agencia de viajes en Pasto, Nariño · *"Bienvenido a bordo"*). Toda acción
(cotizador, tarjetas, planes, botón flotante) termina en una conversación de **WhatsApp prellenada**.

## Ejecutar

```bash
npm install
npm start        # http://localhost:4200
npm run build    # salida en dist/blue-travel
npm test
```

## Dónde cambiar cada cosa

| Qué | Dónde |
|---|---|
| Colores, tipografía, radios, sombras (marca) | `src/styles.css` → bloque `@theme` |
| Teléfonos, WhatsApp, dirección, horarios, RNT, redes | `src/app/core/config/brand.config.ts` |
| Paquetes y promociones | `src/app/core/data/packages.data.ts` |
| Tarjetas de servicios | `src/app/core/data/services.data.ts` |
| Imágenes | `public/images/` (WebP; `-card` = recorte de tarjeta, `-sm` = miniatura, sin sufijo = flyer completo) |
| Logo (fondo transparente) | `public/images/logo-blue-travel-{blue,white}.webp`, `logo-icon-{blue,white}.webp` |
| Secciones | `src/app/components/*` (navbar, hero, services, packages, financing, about, contact, footer, whatsapp-fab) |

### Tipografía: Hagrid Text
Es una fuente comercial y no está incluida. Mientras tanto se usa **Plus Jakarta Sans** (Google Fonts).
Para activarla: copia los `.woff2` en `public/fonts/` y descomenta la línea `url(...)` en el `@font-face`
de `src/styles.css`.

### Colores de marca
`#0dbfde` (cian) · `#ffffff` · `#0046bf` (azul) · `#cb8e25` (dorado, solo CTA).
Derivados: `bt-navy #00266b`, `bt-ink #0a1b3d`, `bt-mist #eef6fc`. Sobre dorado y cian se usa texto oscuro
(el blanco no cumple contraste AA).

## Integración con el backend (parcial, lista para terminar)

Sigue `GUIA-INTEGRACION-NUEVA-EMPRESA.md`. Ya está hecho:

- [x] `environment.ts` con `NG_APP_*` y `.env.example` · `proxy.conf.json` (`/api → :3000`, activo en `ng serve`)
- [x] `ApiService` (rutas `/api/v1`) e interceptor de **API token** (`Authorization`, `x-api-token`, `x-workspace-id`)
- [x] `SiteConfigService`: carga config pública y sobreescribe el WhatsApp (se omite sin credenciales)
- [x] `PackagesService`: reemplaza los paquetes estáticos por `GET /crm-products/hydrated`

Cuando exista la empresa:

1. Admin backend: crear `Company`, generar **API token solo lectura**, cargar productos en el CRM,
   configurar `ecm-shipment-configs` (teléfono/WhatsApp) y agregar el dominio del sitio a `CORS_ALLOWED_ORIGINS`.
2. `cp .env.example .env` y completar `NG_APP_API_URL`, `NG_APP_COMPANY_DOMAIN`, `NG_APP_COMPANY_ID`, `NG_APP_API_TOKEN`.
3. En `packages.service.ts` ajustar `toPackage()` (duración, qué incluye, precio) según cómo se carguen los productos
   (por ejemplo usando `tags` o la descripción).
4. Opcional (fuera de la landing): carrito/checkout/pagos y login (ver secciones 5–6 de la guía).

⚠️ Nunca escribas el token en el repo: solo en `.env` (ya está en `.gitignore`).

## Pendientes (TODO)
- Horarios de atención reales, correo y URLs de Instagram/TikTok (`brand.config.ts`; si están vacíos no se muestran).
- Historia real de la agencia (`about.component.ts`) y condiciones del Plan de Ahorro Programado (`financing.component.ts`).
- `og:image` absoluta de 1200×630 en `index.html` al tener dominio.
- Subir la fuente Hagrid Text.
- El logo se extrajo de los flyers (no hay archivo original): pide el logo vectorial (SVG) para máxima nitidez.
