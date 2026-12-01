# UrbanStyle PWA — cuatro versiones

| Carpeta | Display | Orientation |
|---|---|---|
| browser | browser | any |
| minimal-ui | minimal-ui | portrait |
| standalone | standalone | portrait |
| fullscreen | fullscreen | landscape |

## Publicar con GitHub Pages
1. Crear un repositorio público llamado urbanstyle-pwa.
2. Subir las cuatro carpetas a la raíz del repositorio, junto con este README.
3. En Settings > Pages seleccionar Deploy from a branch, main, / (root), Save.
4. Usar la URL real que GitHub Pages muestra y añadir browser/, minimal-ui/, standalone/ o fullscreen/.

## Pruebas
- Localmente: ejecutar `python -m http.server 8000` desde esta carpeta y abrir http://localhost:8000/browser/ (o las demás carpetas).
- En Chrome DevTools > Application verificar Manifest, Service Workers y Cache Storage. Esperar activación y recargar.
- Desconectar la red y recargar; revisar catálogo, filtros, carrito e imágenes. El contacto y la compra siguen siendo simulaciones originales, no servicios de red.
- En el teléfono abrir la URL HTTPS, usar el menú de instalación si existe y abrir desde el icono. Girar el dispositivo y describir lo observado. Desinstalar desde el sistema o navegador.
- browser puede abrirse como pestaña o acceso directo; minimal-ui y fullscreen pueden usar modos alternativos si el navegador no los admite. La orientación puede no aplicarse. No modificar el código durante la demostración.
- Probar en otro navegador/dispositivo y anotar los resultados reales.

Los iconos Font Awesome son SVG locales para permitir uso sin conexión.
