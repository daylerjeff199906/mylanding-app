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
