# Mega Solution · Catálogo digital

Catálogo web estático, adaptable a celulares, con búsqueda, filtros, variantes, colores y consultas mediante WhatsApp. No requiere servidor de aplicaciones, base de datos, API ni instalación de dependencias.

## Vista previa local

Desde esta carpeta ejecuta:

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000/ en el navegador.

## Integración con tu web

1. Conserva todos los archivos y la carpeta `assets/` juntos.
2. Publica el contenido de este repositorio en una carpeta `catalogo/` dentro de tu sitio web.
3. Agrega un enlace a `/catalogo/` en el menú o portada de tu web existente.
4. Prueba en un celular la selección de modelo, capacidad, SIM, color y el botón de WhatsApp.

El catálogo usa rutas relativas y no necesita modificar el resto de la web.

## Archivos

- `index.html`: estructura y contenido de la página.
- `styles.css`: diseño, animaciones y adaptación móvil.
- `products.js`: modelos, variantes, colores y precios referenciales.
- `app.js`: filtros, selección y generación del mensaje de WhatsApp.
- `assets/`: logo, imágenes y catálogo PDF.

## Actualización

Edita `products.js` para actualizar precios y disponibilidad de referencia. Revisa también el PDF si lo actualizas. No se conecta automáticamente a un inventario en tiempo real.

Las consultas se abren en WhatsApp con el número +51 994 045 383. El cliente debe confirmar y enviar el mensaje; no se envía automáticamente ni se cobra en línea.

Los precios son referenciales y están sujetos a disponibilidad y, en Open Box, a la condición del equipo.
