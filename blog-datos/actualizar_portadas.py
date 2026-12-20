#!/usr/bin/env python3
"""Actualiza el bloque "ultimo articulo del blog" en las 8 portadas (index.html).

Uso (desde la raiz del repositorio):  python3 -I blog-datos/actualizar_portadas.py

Lee blog-datos/bloques-portada.json. Es idempotente: la primera vez inserta el CSS y
el bloque; despues reemplaza lo que hay entre <!-- BLOG-ULTIMO:INICIO --> y
<!-- BLOG-ULTIMO:FIN -->.
"""
import html
import json
import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
CFG = json.loads((RAIZ / "blog-datos" / "bloques-portada.json").read_text(encoding="utf-8"))

INI = "<!-- BLOG-ULTIMO:INICIO -->"
FIN = "<!-- BLOG-ULTIMO:FIN -->"
CSS_INI = "/* BLOG-ULTIMO-CSS:INICIO */"
CSS_FIN = "/* BLOG-ULTIMO-CSS:FIN */"

CSS = f"""        {CSS_INI}
        .blog-latest-section {{ background: #f8f9fa; }}
        .blog-latest-card {{ max-width: 800px; margin: 0 auto; background: white; border: 1px solid #e0e0e0; border-radius: 12px; padding: 24px 28px; box-shadow: 0 4px 15px rgba(0,0,0,0.06); }}
        .blog-latest-tag {{ display: inline-block; font-size: 0.8em; background: #e8f5e9; color: #33691e; border-radius: 20px; padding: 2px 12px; font-weight: 600; margin-bottom: 8px; }}
        .blog-latest-card h3 {{ font-size: 1.4em; margin-bottom: 8px; line-height: 1.3; }}
        .blog-latest-card h3 a {{ color: #2c3e50; text-decoration: none; }}
        .blog-latest-card h3 a:hover {{ color: #2196F3; }}
        .blog-latest-card p {{ margin-bottom: 10px; }}
        .blog-latest-date {{ font-size: 0.9em; color: #888; }}
        .blog-all {{ text-align: center; margin-top: 24px; }}
        .blog-all a {{ color: #2196F3; font-weight: 600; text-decoration: none; font-size: 1.1em; }}
        .blog-all a:hover {{ text-decoration: underline; }}
        section .blog-latest-note {{ font-size: 0.9em; color: #888; margin: 6px 0 0; }}
        {CSS_FIN}
"""


def esc(t):
    return html.escape(t, quote=False)


def bloque(pag):
    a = CFG["latest"][pag["idioma_articulo"]]
    nota = ""
    if pag["nota"]:
        nota = f'\n            <p class="blog-latest-note">{esc(pag["nota"])}</p>'
    return f"""    {INI}
    <section class="blog-latest-section">
        <div class="container">
            <h2>\U0001F4F0 {esc(pag["encabezado"])}</h2>
            <div class="blog-latest-card" lang="{pag["idioma_articulo"]}">
                <span class="blog-latest-tag">{esc(a["etiqueta"])}</span>
                <h3><a href="{pag["prefijo"]}{a["archivo"]}">{esc(a["titulo"])}</a></h3>
                <p>{esc(a["resumen"])}</p>
                <span class="blog-latest-date">{esc(a["fecha"])}</span>
            </div>
            <div class="blog-all">
                <a href="{pag["prefijo"]}index.html">{esc(pag["ver_todo"])} &rarr;</a>{nota}
            </div>
        </div>
    </section>
    {FIN}
"""


def procesar(pag):
    ruta = RAIZ / pag["archivo"]
    crudo = ruta.read_bytes()
    bom = crudo.startswith(b"\xef\xbb\xbf")
    texto = crudo.decode("utf-8-sig")
    crlf = "\r\n" in texto
    t = texto.replace("\r\n", "\n")

    # CSS
    if CSS_INI in t:
        i = t.index(CSS_INI)
        j = t.index(CSS_FIN) + len(CSS_FIN)
        # incluir la sangria previa y el salto de linea final
        i = t.rfind("\n", 0, i) + 1
        j = t.index("\n", j) + 1
        t = t[:i] + CSS + t[j:]
    else:
        k = t.index("</style>")
        k = t.rfind("\n", 0, k) + 1
        t = t[:k] + CSS + t[k:]

    # Bloque
    nuevo = bloque(pag)
    if INI in t:
        i = t.rfind("\n", 0, t.index(INI)) + 1
        j = t.index("\n", t.index(FIN)) + 1
        t = t[:i] + nuevo + t[j:]
    else:
        marca = "<!-- Footer -->" if "<!-- Footer -->" in t else "<footer"
        k = t.index(marca)
        k = t.rfind("\n", 0, k) + 1
        t = t[:k] + nuevo + "\n" + t[k:]

    if crlf:
        t = t.replace("\n", "\r\n")
    salida = t.encode("utf-8")
    if bom:
        salida = b"\xef\xbb\xbf" + salida
    ruta.write_bytes(salida)
    print("OK", pag["archivo"])


if __name__ == "__main__":
    for p in CFG["paginas"]:
        try:
            procesar(p)
        except Exception as e:  # noqa: BLE001
            print("ERROR", p["archivo"], e)
            sys.exit(1)
