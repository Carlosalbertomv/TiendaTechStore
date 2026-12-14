# TechStore

Tienda demostrativa desarrollada con Angular para presentar computadoras, componentes y periféricos en Santa Cruz, Bolivia. Incluye catálogo con búsqueda y filtros, carrito de cotización, formulario de contacto y solicitudes preparadas para enviar por WhatsApp.

Los productos, precios, horario e imágenes son ilustrativos. No hay backend ni pagos en línea; los pedidos se comparten con el número de WhatsApp de ejemplo configurado en la aplicación.

## Requisitos

- Node.js compatible con Angular CLI 22.
- npm.

## Desarrollo local

```bash
npm install
npm start
```

Abre `http://localhost:4200/`. La aplicación se recarga al guardar cambios.

## Compilación

```bash
npm run build
```

Los archivos de producción se generan en `dist/techstore/`.

## Pruebas

```bash
npm test -- --watch=false
```

## Estructura principal

- `src/app/app.ts`, `app.html` y `app.scss`: lógica, estructura y estilos de la tienda.
- `src/app/product-card.ts`: tarjeta reutilizable de producto.
- `src/app/products.data.ts`: catálogo de ejemplo.
- `src/app/app.spec.ts`: pruebas del catálogo y carrito.
