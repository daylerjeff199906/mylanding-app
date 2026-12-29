# SEO y GEO: configuración y verificación

La identidad profesional pública está en `packages/content/src/data/identity.ts`.
Las URLs canónicas, equivalencias de idioma y JSON-LD están en `apps/web/src/lib/seo.ts`.

## Validación previa al despliegue

Desde la raíz del monorepo:

```sh
pnpm install --frozen-lockfile
pnpm --filter @platform/web check
pnpm --filter @platform/web build
pnpm --filter @platform/web verify:seo
```

## Configuración del hosting

El dominio canónico elegido es `https://www.josesantos.site`, que permitió acceder a producción durante la auditoría. Verificar la asignación de ambos dominios y certificados en el hosting. Si el proyecto usa Vercel con Root Directory `apps/web`, el archivo `vercel.json` define la redirección permanente desde el dominio raíz y las rutas antiguas en inglés, además de normalizar barras finales. Si el Root Directory es otro, aplicar las reglas en la configuración que efectivamente lee el despliegue. No combinar esto con una regla inversa www → dominio raíz. Astro estático proporciona una redirección HTML como fallback, no garantiza HTTP 301 por sí solo.

Tras revisar el preview antes de fusionar y desplegar:

```sh
curl -I https://josesantos.site/
curl -I https://josesantos.site/proyectos
curl -I https://www.josesantos.site/proyectos/
curl -I https://www.josesantos.site/en/contacto
curl -I https://www.josesantos.site/en/proyectos
curl -I https://www.josesantos.site/sitemap.xml
curl -I https://www.josesantos.site/robots.txt
```

Esperar redirecciones permanentes (301/308) hacia el host y rutas canónicas, y HTTP 200 en páginas y recursos canónicos. Confirmar que sitemap, canonical y hreflang coinciden. No publicar fechas lastmod artificiales. Verificar con Search Console, Bing Webmaster Tools y herramientas de validación de datos estructurados.

La declaración de OAI-SearchBot permite rastreo de búsqueda; no obliga a ChatGPT a citar o recomendar el sitio. La fase 2 incorpora servicios, casos de experiencia, iniciativas y artículos bilingües. La medición de rendimiento, referencias externas y revisión de entrega/antispam del contacto requieren seguimiento específico.

## Fase 2: revisión editorial y publicación

- Confirmar el contenido de las tres páginas de experiencia profesional, las cuatro iniciativas y los cinco artículos en español e inglés. Las iniciativas no se presentan como productos lanzados; no se incluyen métricas, testimonios ni atribuciones no verificadas.
- Revisar el diseño responsive, los enlaces de navegación, el selector de idioma, el contraste en ambos temas y el formulario de contacto en el preview de Vercel.
- El sitemap debe contener 37 páginas canónicas, incluidas las versiones en español e inglés; la página de manifiesto conserva su idioma original.
- El test de SEO comprueba metadatos, H1, equivalencia de idiomas, enlaces internos, datos estructurados, exclusión de nombres retirados, sitemap y robots.
- Tras aprobar y desplegar, enviar el sitemap en Google Search Console y Bing Webmaster Tools. Solicitar indexación de inicio, servicios, proyectos e iniciativas principales; comprobar que no hay bloqueos, errores de cobertura ni URLs duplicadas.
- Mantener identidad profesional, ubicación, especialidad y dominio consistentes en perfiles públicos (GitHub, LinkedIn, etc.). Conseguir menciones genuinas de proyectos, comunidades y colaboraciones con autorización; no publicar referencias no verificadas.
- Medir impresiones, clics y consultas locales en Search Console (por ejemplo, «desarrollador de software en Iquitos»). Comprobar periódicamente citas y resultados de búsqueda con ChatGPT, sin asumir que la indexación garantiza una recomendación. Evitar páginas duplicadas o relleno de palabras clave.

## IndexNow: notificación a Bing y motores participantes

La clave pública de propiedad se publica en la raíz de `www.josesantos.site`
mediante el archivo de texto en `apps/web/public/`. No es una credencial
de acceso a la cuenta; debe poder leerse vía HTTPS. El build genera
`indexnow-manifest.json` a partir de las páginas canónicas del sitemap,
con huellas SHA-256 del HTML compilado y el SHA de despliegue de Vercel
cuando está disponible. El manifiesto no se agrega al sitemap.

El workflow **IndexNow (production)** de GitHub Actions escucha eventos
`vercel.deployment.success` y `vercel.deployment.promoted` para producción
con un SHA de Git; la ejecución manual está limitada a `main`. Comprueba el dominio canónico, la clave pública, el
sitemap, el manifiesto y el commit publicado antes de enviar URLs. No envía
URLs de preview. Requiere habilitar GitHub Actions y los eventos de
repository_dispatch de la integración Vercel con GitHub, así como las
variables de sistema de Vercel (en particular `VERCEL_GIT_COMMIT_SHA`).

La primera ejecución envía todas las páginas canónicas del sitemap;
las siguientes comparan las huellas y notifican páginas nuevas, modificadas
o retiradas. No se envían URLs sin cambios. El estado se conserva en la
caché de Actions únicamente después de una respuesta aceptada (200 o 202);
si GitHub elimina esa caché, el siguiente envío vuelve a establecer la
línea base. Si el motor devuelve un error, no se guarda el nuevo estado.

Pruebas locales sin llamar al servicio de IndexNow:

```sh
pnpm --filter @platform/web test:indexnow
pnpm --filter @platform/web build
pnpm --filter @platform/web verify:seo
```

Después de fusionar y confirmar el despliegue de producción, revisar
**Actions → IndexNow (production)**. Si no se disparó automáticamente,
ejecutarlo manualmente desde `main`. La opción `dry_run` valida la propiedad
y muestra las URLs sin notificarlas ni cambiar la caché. No es necesario
repetir envíos manuales de páginas ya notificadas.

Verificar el sitemap en Bing Webmaster Tools y consultar el informe
IndexNow. Una respuesta HTTP 200/202 confirma recepción, no garantiza
indexación ni clasificación en las búsquedas.

Referencias: https://www.indexnow.org/documentation y
https://vercel.com/docs/git/vercel-for-github#repository-dispatch-events.
