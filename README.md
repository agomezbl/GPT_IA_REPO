# Arkanoid sencillo

Esta versión del juego funciona solo con archivos estáticos (HTML, CSS y JavaScript). Para probarlo o jugarlo sigue estos pasos:

## Jugar rápido
1. Descarga o clona el repositorio.
2. Abre `index.html` con tu navegador (doble clic o "Abrir con" → navegador). No necesitas instalar nada más.

## Jugar con un servidor local (opcional)
Si prefieres evitar restricciones del navegador con archivos locales:
1. Instala una utilidad de servidor estático (por ejemplo `npx serve` o la extensión Live Server en VS Code).
2. Desde la carpeta del proyecto ejecuta `npx serve .` y abre la URL que te indique (normalmente http://localhost:3000).

## Controles y reglas
- Mueve la barra con las teclas de flecha **izquierda** y **derecha**.
- Pulsa **Espacio** para reiniciar la partida en cualquier momento.
- Rompe todos los bloques para subir de nivel; cada nivel aumenta la velocidad.
- Tienes 3 vidas: si la pelota toca el borde inferior pierdes una.

## Archivos principales
- `index.html`: estructura de la página y paneles de información.
- `style.css`: estilos, gradientes y maquetado responsive del tablero.
- `script.js`: lógica del juego en canvas (puntuación, niveles, colisiones, reinicio).

¡Listo! Abre el juego y disfruta del Arkanoid sencillo.
