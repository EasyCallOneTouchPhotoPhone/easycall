# Playbook del blog semanal de EasyCall (versión nube)

Tarea semanal que se ejecuta sola sobre este repositorio. Sitio: https://easycallonetouchphotophone.github.io/easycall/

## Idiomas
Cada artículo se publica en DOS versiones con el mismo contenido:
- Español: `blog/<slug-es>.html`, índice `blog/index.html`.
- Inglés: `blog/en/<slug-en>.html`, índice `blog/en/index.html` (traducción fiel, no resumen).
Las portadas muestran: español para es, eu y pt; inglés para en, de, fr, ja y zh (lo gestiona el script, ver paso 5).

## Archivos
- `blog/` y `blog/en/` : `blog.css` (compartido, en `blog/`), `index.html` y un `.html` por artículo.
- Plantillas de referencia: `blog/ofecum-granada-mayores-activos.html` (es) y `blog/en/ofecum-granada-active-seniors.html` (en). Copiar estructura, CSS, canonical, og, hreflang y JSON-LD. Cada versión enlaza a la otra (`hreflang` en el `<head>` y enlace "English"/"Español" en la barra superior).
- `blog-datos/entidades-autorizadas.csv` : está en el repositorio privado `EasyCallOneTouchPhotoPhone/easycall-blog-datos`, no en este. Entidades que han confirmado datos y no son baja. Única fuente para reseñas. No copiar el fichero a este repositorio, que es público.
- `blog-datos/registro-publicaciones.csv` : lo ya publicado (una fila por idioma).
- `blog-datos/bloques-portada.json` : datos del último artículo que se muestra en las 8 portadas (campo `latest.es` y `latest.en`) y textos fijos por idioma.
- `blog-datos/actualizar_portadas.py` : actualiza el bloque "Del blog" en las 8 portadas.
- `sitemap.xml` : añadir las dos URLs nuevas con `lastmod`.

## Rotación por día del mes del lunes de ejecución
| Días 1–7 | Entidad de la semana (reseña) | etiqueta es "Entidad de la semana" / en "Organization of the week" |
| Días 8–14 | Guía útil para mayores y familias | "Guía" / "Guide" |
| Días 15–21 | Actualidad o estacional | "Actualidad" / "News" |
| Días 22–31 | Dato propio con las entidades autorizadas | "Datos" / "Data" |
Si el formato es reseña y no hay entidad con `estado` pendiente, publicar una Guía en su lugar. Si es "Datos" y hay pocas entidades, publicar una Guía.

## Reseña
- Elegir una fila de `entidades-autorizadas.csv` cuyo estado empiece por "pendiente" y que no esté en el registro.
- Leer también su web pública para completar datos. Solo hechos comprobables; lo que no conste se omite o se remite a su web. Nunca inventar cuotas, horarios o cifras.
- Datos corporativos solamente; nada de datos personales de personas físicas.
- Estructura como la plantilla: respuesta directa en el primer párrafo, ficha rápida, qué es, qué ofrece, contacto, 3 preguntas frecuentes, CTA a EasyCall, nota de fuentes con vía de corrección.
- JSON-LD: Article + Organization + FAQPage. 600–900 palabras.

## Guía, Actualidad, Datos
- Guías: temas útiles (tecnología fácil, seguridad, ocio, soledad, cuidadores). Primer párrafo = respuesta directa; FAQ; CTA natural a EasyCall donde encaje, sin forzar. Citar solo datos y fuentes oficiales comprobables, con año.
- Datos: contar solo sobre `entidades-autorizadas.csv`.

## Pasos
1. Determinar formato de la semana.
2. Crear `blog/<slug-es>.html` y `blog/en/<slug-en>.html` (slugs en minúsculas, sin tildes, con guiones). En el artículo en inglés, el CTA y el logo enlazan a `../../en/index.html` y a `../../images/logo.png`; el CSS es `../blog.css`.
3. Insertar la tarjeta al principio de `blog/index.html` y de `blog/en/index.html`, entre `POSTS:INICIO` y `POSTS:FIN`.
4. Añadir las dos URLs a `sitemap.xml`; añadir dos filas a `blog-datos/registro-publicaciones.csv`; si es reseña, marcar la entidad como "publicada <fecha>" en `entidades-autorizadas.csv`.
5. Editar `blog-datos/bloques-portada.json`: sustituir `latest.es` y `latest.en` (etiqueta, titulo, resumen, fecha, archivo) por los del nuevo artículo (fecha en texto: "28 de diciembre de 2026" / "December 28, 2026"). Después ejecutar desde la raíz del repo: `python3 -I blog-datos/actualizar_portadas.py`. Debe imprimir `OK` ocho veces. No editar a mano los bloques de las portadas.
6. Comprobar enlaces relativos y que el HTML cierra bien.
7. Commit con mensaje `Blog: <título>` y push a `main`. Si se ha marcado una entidad, commit `Publicada: <id>` y push a `main` también en `easycall-blog-datos`.
8. Resumen breve de lo publicado.

## Bajas
Si en el repositorio o en una incidencia consta que una entidad pide retirada o corrección, aplicarlo y marcar su `estado` como "baja".
