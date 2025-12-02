# Visión General del Proyecto: AGROPOLI & DECARBONIKA

Este proyecto es una propuesta institucional interactiva para el Grupo Banco Mundial, mostrando una cooperación técnico-financiera entre Capitalimprese, For Kenya ETS y el Instituto de Investigación Prof. Arioli. El sitio web presenta el programa multinacional AGROPOLI & DECARBONIKA, destacando proyectos clave en varios países y el modelo de financiación sostenible.

## Esquema del Proyecto

### Estilo y Diseño

*   **Paleta de Colores:** Inspirada en la naturaleza y la tierra.
    *   Verde Oliva Oscuro (`#283618`) como color primario.
    *   Terracota/Cobre (`#BC6C25`) como color de acento.
    *   Blanco Roto/Cremoso (`#FEFDF6`) para fondos secundarios.
*   **Tipografía:** `Poppins` de Google Fonts, para una apariencia moderna y legible.
*   **Fondo:** Una imagen de fondo fija y sutil (`https://i.imgur.com/0eooUNx.png`) que añade textura sin distraer.
*   **Tarjetas con Efecto 3D:** Las tarjetas de información y las secciones se levantan y giran ligeramente al pasar el ratón por encima, creando una sensación de profundidad.
*   **Carrusel de Logos:** Un carrusel de logos en bucle infinito para mostrar a los socios del proyecto.
*   **Diseño Responsivo:** El diseño se adapta a diferentes tamaños de pantalla, desde dispositivos móviles hasta ordenadores de sobremesa.

### Características

*   **Encabezado Fijo:** El encabezado se oculta al hacer scroll hacia abajo y reaparece al hacer scroll hacia arriba para una mejor experiencia de usuario.
*   **Acordeón de Países:** Los proyectos clave en cada país se presentan en un formato de acordeón interactivo.
*   **Página de Detalles:** Una página de detalle dedicada para el proyecto de Bosnia y Herzegovina, con un diseño más elaborado que incluye gráficos y una línea de tiempo.
*   **Punto de Restauración:** Se ha creado un punto de restauración (`punto01`) de los archivos principales (`index.html`, `style.css`, `main.js`, `country-details/bosnia-herzegovina.html`) para poder revertir a una versión estable si es necesario.

## Plan de Cambio Actual: Segunda Actualización del Carrusel de Logos

1.  **Sustitución y adición de logos:**
    *   Se ha sustituido el logo `https://i.imgur.com/2weWDiU.png` por `https://i.imgur.com/PqtytTc.png`.
    *   Se ha añadido un nuevo logo: `https://i.imgur.com/SAdqPpl.png`.
    *   El carrusel ahora contiene 4 logos únicos, duplicados a 8 en total para mantener el efecto de bucle.

2.  **Ajuste de la animación del carrusel:**
    *   Se ha modificado `style.css` para adaptar la animación al nuevo número de logos.
    *   El ancho de `.carousel-track` se ha ajustado a `calc(200px * 8)`.
    *   La animación `@keyframes scroll` ahora desplaza el carrusel `calc(-200px * 4)`.
    *   La duración de la animación se ha incrementado a `25s` para mantener una velocidad de desplazamiento agradable.

---

### Historial de Cambios Anteriores

*   **Actualización Inicial del Carrusel de Logos:**
    *   Se reemplazaron los logos originales por un conjunto de tres nuevos logos.
    *   Se ajustó el CSS para unificar el tamaño de los logos a un alto de `80px` con `object-fit: contain`.
