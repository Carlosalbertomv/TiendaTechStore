---
name: cambiar-paleta
description: Cambia la paleta de colores de la página web modificando las variables CSS globales y los colores hardcodeados. Úsala cuando el usuario pida cambiar los colores, el tema, activar modo oscuro o claro, aplicar un estilo visual (cyberpunk, minimalista, pastel, etc.) o usar un color concreto (#FF0000, "azul oscuro", "verde menta").
---

# Cambiar la paleta de colores

## Procedimiento

1. **Interpreta la petición.** Identifica si el usuario dio colores exactos (`#FF0000`), nombres ("azul oscuro") o un estilo vago ("cyberpunk"). Si dio un solo color o un estilo, deriva una paleta coherente con estos roles:
   - Primario y secundario
   - Acento
   - Fondo y superficie (tarjetas, modales)
   - Texto y texto secundario
   - Bordes
   - Estados (éxito, error, advertencia), solo si ya existen en el proyecto

2. **Localiza los estilos.** No asumas rutas fijas. Busca con grep dónde se definen los colores:
   - Archivos que contengan `:root` o `--` (variables CSS), normalmente `src/styles.scss`, `src/app/app.scss` o similares.
   - Colores hardcodeados: `#hex`, `rgb(`, `rgba(`, `hsl(` y nombres como `white`, `black`, `red` en `.css`, `.scss` y estilos de componentes.

3. **Modifica en este orden de prioridad:**
   1. Variables en `:root`: cambia ahí los valores.
   2. Si no hay variables, cambia los selectores principales (`body`, `.btn`, `.header`, etc.).
   3. Colores hardcodeados en componentes: si son más de ~10, avisa al usuario y pregunta antes de tocarlos. Si son pocos, reemplázalos por variables cuando sea posible.

4. **No olvides los detalles que suelen quedarse con el color viejo:**
   - Estados `:hover`, `:focus`, `:active` y `:disabled`
   - Sombras (`box-shadow`), bordes y separadores
   - Gradientes, placeholders, scrollbars y enlaces
   - Colores en formatos distintos (`rgb`, `hsl`) que equivalen al color antiguo

5. **Verifica el contraste (WCAG).** Texto normal: mínimo 4.5:1. Texto grande y elementos de interfaz: mínimo 3:1. Si cambias a fondo oscuro, usa texto claro (`#FFFFFF` o gris muy claro); si el fondo es claro, usa texto oscuro. Si un par de colores pedido por el usuario no cumple, ajusta el tono lo mínimo necesario y avísalo.

6. **Reporta los cambios.** Al terminar, resume:
   - Archivos modificados
   - Variables cambiadas, con valor anterior → valor nuevo (HEX exactos)
   - Cualquier ajuste de contraste que hiciste
   - Colores hardcodeados que dejaste sin tocar, si los hay

## Ejemplo

Petición: "pon la página en modo oscuro".

- `--bg: #121212`
- `--surface: #1E1E1E`
- `--text: #FFFFFF`
- `--text-muted: #B3B3B3`
- `--border: #2C2C2C`

Revisa también que las sombras, los hovers y las tarjetas no sigan usando blanco.