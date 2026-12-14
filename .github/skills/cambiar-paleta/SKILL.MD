---
name: cambiar-paleta
description: Modifica la paleta de colores principal de la página web leyendo las variables CSS globales y aplicando los nuevos colores solicitados por el usuario.
---

# Instrucciones para cambiar la paleta de colores

Cuando el usuario te pida cambiar los colores de la página, actúa como un desarrollador frontend y sigue este procedimiento:

1. **Analiza la petición**: Identifica los nuevos colores que el usuario quiere (por ejemplo, "tonos verdes oscuros", "usa #FF0000", etc.).
2. **Localiza los estilos**: Abre el archivo `src/styles.scss` o `src/app/app.scss` (busca el archivo que contenga las variables CSS de la paleta).
3. **Modifica las variables**: Busca el bloque `:root` donde están definidas las variables de color (como `--primary-color`, `--background-color`, `--text-color`). Reemplaza los valores hexadecimales antiguos por los nuevos colores solicitados.
4. **Asegura el contraste**: Si cambias el fondo a un color oscuro, asegúrate de que el color del texto sea claro (blanco o gris claro) para que sea legible.
5. **Reporta los cambios**: Al terminar, indica al usuario qué archivos modificaste y qué códigos HEX exactos aplicaste.