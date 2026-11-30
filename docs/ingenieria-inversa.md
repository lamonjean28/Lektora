# Ingeniería inversa · <Sitio de referencia>

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/mg/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- **¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`…)? ¿Cuáles faltan?**
  En tus capturas de la portada se observa `<html>`, `<head>` y `<body id="signedOutHome" class="home">` con bloques `<script>` y un `<span>` oculto con `itemscope`/`itemtype` de Schema.org[cite: 1, 3]. Al inspeccionar `Elements` en Goodreads, verifica la presencia real de `<header>`, `<nav>`, `<main>`, `<article>` o `<footer>` frente a `<div>` genéricos; en muchas vistas heredadas faltan landmarks claros como `<main>` o etiquetas semánticas consistentes en listas de libros.
- **¿Cómo está organizado el layout (Flexbox, Grid)?**
  El `<html>` expone clases de entorno como `desktop`, `flexbox` y `flexwrap`, y el contenido combina columnas en escritorio con un apilamiento/escalado estrecho a `375 × 812` donde aparecen banners horizontales y franjas laterales vacías o comprimidas[cite: 1, 3]. En tu recreación de **Lektora** (`clon/`), organiza el catálogo y las estanterías con **CSS Grid** y **Flexbox** responsive para `375 px` y `1280 px`.

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | `#181818` en texto base (`body`) y acentos verdes/marrones de Goodreads[cite: 1] · En **Lektora** (`clon/`): `[Definir tu color principal hex]` |
| Color de fondo | `#ffffff` en `body` (con fondos oscuros/crema en banners promocionales)[cite: 1, 4] · En **Lektora** (`clon/`): `[Definir tu color de fondo hex]` |
| Tipografía de títulos | `[Revisar en Computed sobre un h1/título de libro en Goodreads]` · En **Lektora** (`clon/`): `[Definir fuente de títulos]` |
| Tipografía de texto | `"Lato", "Helvetica Neue", Helvetica, Arial, sans-serif` (y `sans-serif` de respaldo)[cite: 1] · En **Lektora** (`clon/`): `[Definir fuente de texto]` |
| Tamaño base del texto | `12px` en `body, ol, ul, td, th` (con `line-height: 18px` en `body, p, ol, ul, td, th`)[cite: 1] · En **Lektora** (`clon/`): `[Definir tamaño base, ej. 16px]` |
| Espaciado típico | `margin: 0` y `padding: 0` en reglas base; revisa `padding`/`gap` en tarjetas y botones en `Computed`[cite: 1] |
| Radio de bordes | `[Revisar border-radius en Computed sobre botones o tarjetas de Goodreads]` |

## 3. Red (pestaña Network → Fetch/XHR)

- **¿Qué peticiones hace al cargar? ¿A qué URL?**
  En tu captura de `Network` (`375 × 812`, `Disable cache` activo) se registran **72 requests**, **1.9 MB transferred** y **5.1 MB resources**, con `DOMContentLoaded` en `3.44 s` y `Finish` en `15.46 s`[cite: 4]. Filtra por **Fetch/XHR** para anotar las URLs exactas de datos/fragmentos (en la captura general aparecen llamadas `xhr` como `m=el_main` y `translate?html`, junto a peticiones `204` de telemetría `gen204` y `ping` hacia `com.amazon.csm.csa.prod` y `log?...`)[cite: 4].
- **¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.**
  Al hacer clic en una petición dentro de **Fetch/XHR** y abrir la pestaña **Response** o **Preview**, verifica si responde en `application/json` o HTML/texto; si es JSON, pega aquí un extracto resumido (por ejemplo `{"status": "ok", "items": [...]}`).
- **¿Qué pasa en la red cuando filtras o buscas?**
  Abre `Network` (filtrando `Fetch/XHR`), escribe en el buscador o cambia un filtro en Goodreads y observa si dispara peticiones `XHR`/`Fetch` adicionales o si filtra en cliente; en **Lektora** (`clon/`), el filtrado y la búsqueda operan al instante en memoria/estado local sin llamadas externas innecesarias.
  
## 4. Estado (pestaña Application)

- **¿Qué guarda en la URL (parámetros)?**
  En la portada (`https://www.goodreads.com/`) no hay query params iniciales[cite: 5, 6]; al navegar a búsquedas, estanterías o fichas de libros en Goodreads, anota aquí los parámetros observados (por ejemplo `q=...` o `page=...`), y en `clon/libro.html` usa `?id=<id_libro>` para cargar el detalle del libro.
- **¿Qué guarda en cookies y localStorage?**
  Abre **Application → Cookies** y **Application → Local Storage** en DevTools para listar las claves de sesión, preferencia o caché de Goodreads; en **Lektora** (`clon/`), guarda las estanterías (*Quiero leer*, *Leyendo*, *Leído*), `pagina_actual` y notas en `localStorage` bajo una clave propia (por ejemplo `lektora_state_v1`).

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | 50 (FCP: `3.0 s`, LCP: `11.6 s`, TBT: `420 ms`, CLS: `0`, Speed Index: `22.5 s`)[cite: 5, 6] | `[Puntaje tras auditar clon/ en incógnito]` |
| Accesibilidad | 73[cite: 5] | `[Puntaje tras auditar clon/ en incógnito]` |
| Buenas prácticas | 69[cite: 5] | `[Puntaje tras auditar clon/ en incógnito]` |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | Tipografía base `"Lato", "Helvetica Neue", Helvetica, Arial, sans-serif` con `font-size: 12px`, `line-height: 18px`, `color: #181818` y `background-color: #ffffff` sobre `html.desktop` y `body#signedOutHome.home`[cite: 1]. | `captures/sprint-1/01-goodreads-desktop-styles.png` |
| 2 | A `375 × 812` el layout se comprime/escala con espacio vacío lateral y banners que no colapsan en una columna móvil fluida[cite: 3]. | `captures/sprint-1/02-goodreads-375px.png` |
| 3 | La carga en móvil (`Disable cache`) genera 72 requests, 1.9 MB transferidos, 5.1 MB de recursos y `Finish` en 15.46 s (con `xhr`, `gif` `204` y `ping`)[cite: 4]. | `captures/sprint-1/03-goodreads-network.png` |
| 4 | Lighthouse en incógnito marca Rendimiento 50, Accesibilidad 73, Buenas prácticas 69 y SEO 92[cite: 5]. | `captures/sprint-1/04-goodreads-lighthouse.png` |
| 5 | Las métricas de rendimiento muestran FCP en 3.0 s, LCP en 11.6 s, TBT en 420 ms, Speed Index en 22.5 s y CLS en 0[cite: 6]. | `captures/sprint-1/05-goodreads-lighthouse-metrics.png` |

## 7. Tres mejoras que hice en mi versión (H1.3)

1. **Rendimiento y ligereza en `clon/`:** Recreación en HTML, CSS y JS puro sin scripts heredados ni trackers externos, usando `loading="lazy"` y dimensiones definidas en las portadas para mejorar Rendimiento, FCP y LCP.
2. **Accesibilidad y semántica HTML:** Uso de `<header>`, `<nav>`, `<main>`, `<article>`, `<label>` asociado a controles, texto `alt` descriptivo y buen contraste en la paleta de **Lektora**.
3. **Diseño responsive limpio a `375 px` y `1280 px`:** Estructura fluida sin desbordamiento horizontal ni compresión forzada en `375 px`, con estados de lectura y progreso persistentes en `localStorage`.