# SIERRAX — Sitio web

Sitio web corporativo de **SIERRAX**, empresa peruana de importación y distribución de productos, herramientas, equipos y suministros industriales para los sectores de minería, pesca, agro e industria.

Construido con **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, con arquitectura pensada para crecer: agregar un nuevo producto o sector no requiere crear páginas nuevas, solo editar un archivo de datos.

Identidad visual v2: base clara y premium (blanco / gris muy claro), negro reservado para el footer y algunas secciones de énfasis, rojo únicamente como acento.

---

## 1. Antes de empezar: qué falta por tu parte

Ya no falta nada de tu parte para publicar el sitio:

1. **Fotografías: las 11 ya están integradas como fotos reales**, físicamente incluidas en `public/images/`. Dos de ellas se usan con una autorización expresa tuya pese a mostrar marcas de terceros: `producto-hojas-sierra.jpg` (logo "Bahco"/"Made in Sweden" en la base de las hojas) y `producto-seguridad.jpg` (logo "uvex" en casco y guante).
2. **WhatsApp**: ya está configurado con tu número (+51 972 177 918) en `src/lib/constants.ts`. El botón funciona en el footer y en `/contacto`.

El logo sí es el archivo real que enviaste (no fue recreado): se usó tal cual, solo se le quitó el fondo blanco plano y el margen sobrante para que se vea bien tanto en el header (fondo claro) como en el footer (fondo negro). Ver sección 5.

> **Nota técnica:** este proyecto se generó en un entorno sin acceso a los registros de npm, por lo que no fue posible ejecutar `npm install` / `npm run build` para verificarlo automáticamente aquí. El código fue revisado manualmente con mucho cuidado (balance de sintaxis, tipos, imports, clases de Tailwind, y que las 11 fotos reales existan físicamente y estén bien referenciadas), pero te recomiendo correr `npm run build` en tu computadora antes de publicar (paso 3).

---

## 2. Cómo abrir el proyecto

Necesitas tener instalado **Node.js 18.18 o superior** (recomendado Node 20 LTS). Descárgalo desde [nodejs.org](https://nodejs.org) si no lo tienes.

1. Descomprime la carpeta `SIERRAX-WEB` donde prefieras.
2. Abre una terminal dentro de esa carpeta:
   - **Mac**: clic derecho sobre la carpeta → "Nueva terminal en la carpeta" (o abre Terminal y usa `cd ruta/a/SIERRAX-WEB`).
   - **Windows**: abre la carpeta en el Explorador, escribe `cmd` en la barra de direcciones y presiona Enter.

## 3. Instalar dependencias y ejecutar localmente

```bash
npm install
npm run dev
```

Luego abre [http://localhost:3000](http://localhost:3000) en tu navegador. Los cambios que hagas en el código se reflejan al instante.

Antes de publicar, verifica que compile sin errores con:

```bash
npm run build
```

## 4. Estructura del proyecto

```
SIERRAX-WEB/
├─ src/
│  ├─ app/                  → Páginas (App Router de Next.js)
│  │  ├─ page.tsx           → Home
│  │  ├─ productos/         → /productos (listado) y /productos/[categoria] (detalle)
│  │  ├─ sectores/          → /sectores (listado) y /sectores/[sector] (detalle)
│  │  ├─ nosotros/          → /nosotros
│  │  ├─ contacto/          → /contacto (formulario de cotización)
│  │  ├─ privacidad/        → /privacidad
│  │  ├─ terminos/          → /terminos
│  │  └─ layout.tsx         → Estructura general, fuentes, SEO global
│  ├─ components/           → Piezas reutilizables (Header, Footer, tarjetas, formulario, íconos, etc.)
│  ├─ data/
│  │  ├─ sectors.ts         → ⭐ Lista de sectores (fuente única de verdad)
│  │  └─ products.ts        → ⭐ Lista de productos/categorías (fuente única de verdad)
│  └─ lib/
│     └─ constants.ts       → ⭐ Correo, WhatsApp, navegación, textos globales
└─ public/images/           → Todas las imágenes del sitio
   ├─ logo/                 → Logo real de SIERRAX
   ├─ hero/
   ├─ sectors/
   ├─ products/
   └─ about/
```

## 5. Cómo cambiar textos e imágenes

**Textos generales de la empresa, correo, WhatsApp, menú, "Por qué SIERRAX":**
Edita `src/lib/constants.ts`.

**Textos y descripciones de sectores:**
Edita `src/data/sectors.ts`. Cada sector tiene `name`, `shortDescription` (se ve en las tarjetas) y `longDescription` (se ve en la página de detalle del sector).

**Textos y descripciones de productos:**
Edita `src/data/products.ts` de la misma forma. Actualmente hay 5 categorías: hojas de sierra bimetálicas, herramientas de corte, abrasivos y consumibles, seguridad industrial, y equipos y accesorios industriales.

**Textos de secciones específicas de la home** (hero, nosotros, CTA final): edita directamente `src/app/page.tsx` y `src/components/Hero.tsx`.

**Imágenes — estado actual:**

Las 11 fotografías ya son fotos reales, físicamente incluidas en `public/images/`. No queda ninguna composición gráfica temporal.

| Ubicación en el sitio | Archivo actual | Estado | Dónde actualizar la ruta |
|---|---|---|---|
| Hero (portada) | `public/images/hero/hero-industrial.jpg` | ✅ Foto real | `src/components/Hero.tsx` |
| Sector Minería | `public/images/sectors/sector-mineria.jpg` | ✅ Foto real | `src/data/sectors.ts` |
| Sector Pesca | `public/images/sectors/sector-pesca.jpg` | ✅ Foto real | `src/data/sectors.ts` |
| Sector Agro | `public/images/sectors/sector-agro.jpg` | ✅ Foto real | `src/data/sectors.ts` |
| Industria y manufactura | `public/images/sectors/sector-industria.jpg` | ✅ Foto real | `src/data/sectors.ts` |
| Hojas de sierra bimetálicas | `public/images/products/producto-hojas-sierra.jpg` | ✅ Foto real (con logo "Bahco" visible, uso autorizado por SIERRAX) | `src/data/products.ts` |
| Herramientas de corte | `public/images/products/producto-herramientas-corte.jpg` | ✅ Foto real | `src/data/products.ts` |
| Abrasivos y consumibles | `public/images/products/producto-abrasivos.jpg` | ✅ Foto real | `src/data/products.ts` |
| Seguridad industrial | `public/images/products/producto-seguridad.jpg` | ✅ Foto real (con logo "uvex" visible, uso autorizado por SIERRAX) | `src/data/products.ts` |
| Equipos y accesorios | `public/images/products/producto-equipos.jpg` | ✅ Foto real | `src/data/products.ts` |
| Nosotros | `public/images/about/nosotros.jpg` | ✅ Foto real | `src/app/page.tsx` y `src/app/nosotros/page.tsx` |

Si en el futuro quieres reemplazar cualquiera de estas fotos por otra:

1. Prepara tu fotografía (formato `.jpg` o `.webp` recomendado; buen recorte, buena luz).
2. Súbela a la misma carpeta reemplazando el archivo, o con un nombre distinto.
3. En el archivo indicado en la tabla, actualiza el valor de `image` con la nueva ruta.
4. Actualiza también el texto alternativo (`imageAlt` o `alt`) para que describa la fotografía real.

**Logo:**
El archivo real está en `public/images/logo/sierrax-logo.png` (ya procesado: fondo transparente, recortado). El original sin ningún retoque, tal como lo enviaste, se conserva en `public/images/logo/sierrax-logo-original.jpg` por si alguna vez necesitas volver a procesarlo (por ejemplo, con un archivo de mayor resolución). El componente que lo usa es `src/components/Logo.tsx` — no necesitas tocarlo salvo que cambies de archivo.

## 6. Dónde editar el correo y el número de WhatsApp

Todo se controla desde **`src/lib/constants.ts`**:

```ts
export const COMPANY = {
  ...
  email: "ventas@sierrax.com.pe", // ← cambia aquí el correo comercial
  ...
};

export const WHATSAPP_NUMBER = "51972177918"; // ← ya configurado
```

El número de WhatsApp ya está configurado con el que nos diste (+51 972 177 918), en el formato que requiere WhatsApp: **sin "+", sin espacios, con el código de país incluido**. El botón de WhatsApp en el footer y en `/contacto` ya funciona y abre una conversación directa a ese número. Si alguna vez necesitas cambiarlo, edita `WHATSAPP_NUMBER` con el mismo formato (ejemplo: `"51987654321"`).

## 7. Cómo agregar nuevos productos o sectores (pensado para crecer)

Esta es la parte clave de la arquitectura: **no necesitas crear páginas nuevas ni tocar componentes**.

**Para agregar un producto nuevo:** abre `src/data/products.ts` y copia uno de los bloques existentes, cambia sus valores:

```ts
{
  slug: "mi-nuevo-producto",              // usado en la URL: /productos/mi-nuevo-producto
  name: "Mi nuevo producto",
  shortDescription: "Descripción corta para la tarjeta.",
  longDescription: "Descripción más completa para la página de detalle.",
  image: "/images/products/mi-nuevo-producto.jpg",
  imageAlt: "Descripción de la imagen",
  featured: true,
},
```

Guarda el archivo: automáticamente aparecerá en `/productos` y tendrá su propia página en `/productos/mi-nuevo-producto`, con botón de "solicitar información" incluido.

**Para agregar un sector nuevo:** lo mismo, pero en `src/data/sectors.ts`. Usa `featured: false` si quieres que aparezca solo como mención secundaria en vez de tarjeta principal.

Cuando SIERRAX sume decenas de productos, este mismo patrón funciona sin límite: cada objeto nuevo en la lista es un elemento más en el sitio.

## 8. Cómo publicarlo en Vercel

1. Crea una cuenta gratuita en [vercel.com](https://vercel.com) (puedes entrar con tu correo o con GitHub).
2. Sube esta carpeta a un repositorio de GitHub:
   - Crea un repositorio nuevo (por ejemplo `sierrax-web`), vacío, sin README.
   - Desde la terminal, dentro de la carpeta `SIERRAX-WEB`:
     ```bash
     git init
     git add .
     git commit -m "Sitio SIERRAX"
     git branch -M main
     git remote add origin https://github.com/TU-USUARIO/sierrax-web.git
     git push -u origin main
     ```
3. En Vercel, haz clic en **"Add New" → "Project"** y selecciona ese repositorio.
4. Vercel detecta automáticamente que es un proyecto Next.js: deja la configuración por defecto y haz clic en **"Deploy"**.
5. En un par de minutos tendrás una URL provisional del tipo `sierrax-web.vercel.app` ya funcionando en internet.
6. Cada vez que subas cambios nuevos a GitHub, Vercel actualiza el sitio automáticamente.

(Opcional) Si más adelante conectas el formulario a Formspree o Resend, en Vercel ve a **Project Settings → Environment Variables** y agrega `NEXT_PUBLIC_FORM_ENDPOINT` con la URL de tu servicio.

## 9. Cómo conectar `sierrax.com.pe` desde Namecheap (sin romper el correo)

**Muy importante:** tu correo `ventas@sierrax.com.pe` funciona gracias a registros **MX, SPF (TXT) y/o DKIM (TXT)** en el DNS de Namecheap. Al conectar el dominio a Vercel, **nunca debes borrar ni modificar esos registros** — solo vas a agregar registros nuevos para que la web apunte a Vercel, dejando intactos los de correo.

Pasos:

1. En Vercel, entra a tu proyecto → **Settings → Domains** → escribe `sierrax.com.pe` → **Add**.
2. Vercel te mostrará los registros DNS que debes crear (normalmente):
   - Un registro **A** para `sierrax.com.pe` (raíz) apuntando a la IP de Vercel (`76.76.21.21`), o
   - Un registro **CNAME** para `www.sierrax.com.pe` apuntando a `cname.vercel-dns.com`.
   - Vercel te dirá exactamente cuál necesitas según cómo quieras usar el dominio (con o sin "www").
3. Antes de tocar nada, entra a Namecheap → **Domain List** → tu dominio → **Manage** → pestaña **Advanced DNS**, y toma una captura de pantalla de tu lista actual de registros como respaldo.
4. Identifica y **NO toques**:
   - Los registros tipo **MX** (por lo general uno o más, cada uno con un valor de prioridad).
   - Los registros tipo **TXT** que digan `v=spf1...` (SPF) o que tengan un nombre tipo `default._domainkey` o similar (DKIM).
   - Cualquier otro TXT/CNAME relacionado a tu proveedor de correo (Google Workspace, Zoho, Microsoft 365, etc.).
5. Usa **"Add New Record"** para agregar únicamente el registro A o CNAME que pidió Vercel. No reemplaces ni edites ningún registro existente de otro tipo.
6. Guarda los cambios. La propagación del DNS puede tardar entre unos minutos y 48 horas.
7. Vuelve a Vercel → Domains: cuando el estado cambie a "Valid Configuration" (✅), el dominio ya está conectado.
8. Verifica que el correo `ventas@sierrax.com.pe` siga funcionando enviando un correo de prueba. Si algo falla, revisa que los registros MX/SPF/DKIM originales sigan exactamente como estaban antes del paso 5.

## 10. Resumen rápido de archivos clave

| Qué quiero cambiar | Dónde |
|---|---|
| Correo, WhatsApp, "Por qué SIERRAX" | `src/lib/constants.ts` |
| Textos del hero y CTA final de la home | `src/components/Hero.tsx`, `src/app/page.tsx` |
| Sectores (agregar/editar) | `src/data/sectors.ts` |
| Productos (agregar/editar) | `src/data/products.ts` |
| Imágenes | Ver tabla de la sección 5 |
| Logo | `public/images/logo/sierrax-logo.png` (original sin tocar: `sierrax-logo-original.jpg`) |
| Colores de la marca | `tailwind.config.ts` (tokens `paper`, `mist`, `ink`, `charcoal`, `accent`) |
| Título/descripción para Google (SEO) | `src/app/layout.tsx` |
| Textos legales | `src/app/privacidad/page.tsx`, `src/app/terminos/page.tsx` (revisar con un asesor legal antes de operar formalmente) |
