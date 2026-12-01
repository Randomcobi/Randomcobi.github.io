# Portfolio de videojuegos

Web estática (HTML + Tailwind por CDN + JS sin dependencias). Ábrela con doble clic en `index.html` o con la extensión Live Server de VS Code.

## Estructura

```
index.html        Página (secciones: inicio, showreel, juegos, sobre mí, contacto)
css/styles.css    Estilos propios (paleta azul rosa, tarjetas, modal)
js/games.js       ← TUS JUEGOS: edita este archivo para añadir/cambiar juegos
js/main.js        Lógica (tarjetas, modal, rosa SVG, pétalos)
assets/clips/     Clips cortos en bucle (.webm/.mp4, 3–6 s, sin audio, < 2 MB)
assets/img/       Portadas y capturas
assets/cv.pdf     Tu CV (botón "Descargar CV")
```

## Añadir un juego

1. Sube el tráiler a YouTube (puede ser "oculto") y copia el ID (lo que va tras `v=`).
2. Añade un objeto nuevo en `js/games.js` con `youtube: "TU_ID"`.
3. Opcional: un clip corto en `assets/clips/` y ponlo en `clip`. Se reproduce al pasar el ratón por la tarjeta.

Crear un clip con ffmpeg (5 s desde el segundo 12, 720p, sin audio):

```
ffmpeg -ss 12 -t 5 -i gameplay.mp4 -vf scale=1280:-2 -an -c:v libvpx-vp9 -b:v 1M assets/clips/mi-juego.webm
```

## Pendiente (TODO)

- [ ] Títulos, motores y roles reales en `js/games.js`
- [ ] ID del showreel en `index.html` (`data-youtube=""`)
- [ ] URLs de LinkedIn e itch.io en la sección de contacto

## Publicar gratis

GitHub Pages: sube esta carpeta a un repositorio y activa Settings → Pages → rama `main`.
