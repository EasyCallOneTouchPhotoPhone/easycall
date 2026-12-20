# Playbook del blog semanal de EasyCall (versión nube)

Tarea semanal que se ejecuta sola sobre este repositorio. Sitio: https://easycallonetouchphotophone.github.io/easycall/

## Archivos
- `blog/` : `blog.css`, `index.html` (lista de artículos), un `.html` por artículo.
- Plantilla de referencia: `blog/ofecum-granada-mayores-activos.html` (copiar estructura, CSS, JSON-LD, canonical y og).
- `blog-datos/entidades-autorizadas.csv` : entidades que han confirmado datos y no son baja. Única fuente para reseñas.
- `blog-datos/registro-publicaciones.csv` : lo ya publicado.
- `sitemap.xml` : añadir cada artículo nuevo con `lastmod`.

## Rotación por semana del mes (día del mes del lunes de ejecución)
| Días 1–7 | Entidad de la semana (reseña) | tag "Entidad de la semana" |
| Días 8–14 | Guía útil para mayores y familias | tag "Guía" |
| Días 15–21 | Actualidad o estacional | tag "Actualidad" |
| Días 22–31 | Dato propio con las entidades autorizadas (por provincia, tipo de servicio) | tag "Datos" |
Si el formato es reseña y no hay entidad con `estado` pendiente de publicar, publicar una Guía en su lugar.

## Reseña
- Elegir una fila de `entidades-autorizadas.csv` cuyo estado empiece por "pendiente" y que no esté en el registro.
- Leer también su web pública para completar datos. Solo hechos comprobables; lo que no conste se omite o se remite a su web. Nunca inventar cuotas, horarios o cifras.
- Datos corporativos solamente; nada de datos personales de personas físicas.
- Estructura como la plantilla: respuesta directa en el primer párrafo, ficha rápida, qué es, qué ofrece, contacto, 3 preguntas frecuentes, CTA a EasyCall (`../index.html`), nota de fuentes con vía de corrección.
- JSON-LD: Article + Organization + FAQPage. 600–900 palabras, español claro.

## Guía, Actualidad, Datos
- Guías: temas útiles (tecnología fácil, seguridad, ocio, soledad, cuidadores). Primer párrafo = respuesta directa; FAQ; CTA natural a EasyCall donde encaje, sin forzar. Citar solo datos y fuentes oficiales comprobables, con año.
- Datos: contar solo sobre `entidades-autorizadas.csv`; si hay pocas entidades, no publicar este formato y hacer una Guía.

## Pasos
1. Determinar formato de la semana.
2. Crear `blog/<slug>.html` (slug en minúsculas, sin tildes, con guiones).
3. Insertar la tarjeta al principio de `blog/index.html` entre `POSTS:INICIO` y `POSTS:FIN`.
4. Añadir la URL a `sitemap.xml`; añadir fila a `blog-datos/registro-publicaciones.csv`; si es reseña, cambiar el estado a "publicada <fecha>".
5. Comprobar enlaces relativos, que el HTML cierra bien y que no hay datos inventados.
6. Commit con mensaje `Blog: <título>` y push a la rama principal.
7. Resumen breve de lo publicado.

## Bajas
Si en el repositorio o en una incidencia consta que una entidad pide retirada o corrección, aplicarlo y marcar su `estado` como "baja".
