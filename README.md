# La web de mi brother-in-law

Web de **Persianas Paco**: instalación y reparación de persianas, toldos y mosquiteras.

## Páginas

- `index.html`: portada, servicios, cómo trabajamos y formulario de contacto.
- `productos.html`: productos disponibles, con filtro por tipo (issue #12).
- `blog.html`: consejos y artículos (issue #13).

Las tres comparten `styles.css` y `script.js`.

## Antes de publicar

1. Cambia el número de teléfono en la primera línea de `script.js` (`TELEFONO`). Se actualiza solo en toda la web.
2. Revisa con Paco los productos y si están en stock o bajo pedido (`productos.html`).

## Cómo funciona el formulario

Al enviarlo se abre WhatsApp con el mensaje ya escrito (nombre, servicio y descripción).
Si falta el nombre o el mensaje, se muestra un aviso debajo del campo.
