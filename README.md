# Detecta el Intruso (versión 3)

Juego educativo accesible (HTML5 + Tailwind CSS + JavaScript modular, WCAG 2.2) para niños y adolescentes.

## Cómo ejecutarlo
- **Windows:** doble clic en `Jugar-Windows.bat`.
- **Mac / Linux:** `Jugar-Mac-Linux.command`.
- **VS Code:** *Go Live* con Live Server.
(No abras `index.html` con doble clic: los módulos de JavaScript necesitan el servidor local.)

## Cómo se juega
Configuración **paso a paso**: 1) personaje, 2) ayudas y estilo, 3) temas, 4) tarjetas (3, 4 o 6), ritmo y duración, 5) resumen. No hay cronómetro.

## Imagen de fondo
`src/assets/portada.jpg` se usa solo como fondo suave y desenfocado (elemento `.bg-art` en `index.html` y `src/index.css`). La parte superior tiene solo el título en texto.

## Ilustración de fondo
La ilustración aparece muy suave y desenfocada detrás de todo el juego. Se oculta sola con el contraste Fondo negro/blanco y con "Colores suaves". Para quitarla, borra la línea `<div class="bg-art">` de `index.html`.

## Ajustes guardados
El juego recuerda nombre, personaje, ayudas y opciones en este navegador (no se envían a ningún sitio). Se pueden borrar con el botón del paso 1.

## Contraste
Siempre fondo claro con letra oscura, o fondo oscuro con letra clara. El botón **◐ Contraste** alterna: Normal → Fondo negro (letra blanca) → Fondo blanco (letra negra).

## Cambios importantes
- El intruso ya **no está siempre en la primera tarjeta**: las tarjetas se mezclan.
- La pista ya **no revela la respuesta**: quita una opción incorrecta.
- El foco del teclado se mantiene al pulsar, y la ventana de ayudas atrapa el foco.
