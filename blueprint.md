
# Blueprint del Proyecto: AGROPOLI & DECARBONIKA

## Visión General

Este documento sirve como la fuente única de verdad para el proyecto "AGROPOLI & DECARBONIKA". Detalla la arquitectura de la aplicación, las decisiones de diseño, las características implementadas y el plan de desarrollo continuo.

---

## Esquema del Proyecto (Estado Actual)

La aplicación es un sitio web institucional estático diseñado para presentar una propuesta de cooperación técnico-financiera al Grupo Banco Mundial.

### Estructura de Archivos

*   `index.html`: Página principal de bienvenida.
*   `style.css`: Hoja de estilos principal.
*   `main.js`: Lógica de JavaScript para interacciones (ej. carrusel).
*   `country-details/`: Carpeta con páginas de detalles para cada país.
*   `partner-details/`: Carpeta con páginas de detalles para cada socio.
*   `blueprint.md`: Este mismo documento.

### Estilo y Diseño

*   **Paleta de Colores:** Inspirada en la naturaleza y la tierra.
    *   Verde Oliva Oscuro (`#283618`) como color primario.
    *   Terracota/Cobre (`#BC6C25`) como color de acento.
    *   Tonos para gráficos: `#606C38`, `#DDA15E`.
    *   Fondo claro: `#FFFFFF` para el contenido principal, `#f8f9fa` para elementos secundarios.
*   **Tipografía:** `Poppins` de Google Fonts, para una apariencia moderna y legible.
*   **Fondo:** Una imagen de fondo fija y sutil (`https://i.imgur.com/0eooUNx.png`) que añade textura sin distraer.
*   **Componentes Visuales:**
    *   **Tarjetas:** Contenedores principales para la información con sombras suaves.
    *   **Listas Estilizadas:** Listas con un ícono de flecha (`A4`) para mejorar la legibilidad.
    *   **Acordeón:** En la página principal, para mostrar y ocultar los detalles de cada país.
    *   **Gráficos:** Gráficos circulares tipo dona y tablas para la visualización de datos.
    *   **Botones:** Enlaces con estilos de botón para la navegación.
*   **Diseño Responsivo:** El diseño se adapta a diferentes tamaños de pantalla.

### Características Implementadas

*   **Página Principal (`index.html`):**
    *   Sección de "héroe" con el título principal.
    *   Sección de "Socios Estratégicos" con tarjetas para cada socio.
    *   Sección "Programa Multinacional" con un acordeón de tarjetas para cada país, que enlaza a páginas de detalles.
*   **Páginas de Detalles de Países (`country-details/`):**
    *   Páginas individuales para cada país con información detallada del proyecto.
    *   Uso de iconos y formato estructurado para presentar la información.
    *   Botón para volver a la página principal.
*   **Página de Detalles de Bosnia (`country-details/bosnia-herzegovina.html`):**
    *   Contenido completamente actualizado según las especificaciones del "PROGRAMA AGROPOLI – BOSNIA".
    *   Secciones claras con iconos temáticos.
    *   Tabla para la distribución de hectáreas.
    *   Gráfico circular tipo dona para visualizar el potencial de captura de CO₂ en la sección de Agroforestería.

---

## Plan de Cambios Actual (Completado)

**Objetivo:** Actualizar y refinar la página de detalles de Bosnia y Herzegovina.

**Pasos Realizados:**

1.  **Reemplazo de Contenido:** Se actualizó todo el cuerpo del archivo `country-details/bosnia-herzegovina.html` con el nuevo texto proporcionado por el usuario, detallando el "PROGRAMA AGROPOLI – BOSNIA".
2.  **Eliminación de Icono:** Se quitó el emoji de la bandera de la República Democrática del Congo del encabezado de la sección "2. ORIGEN DEL MODELO – RDC COMO CASO PILOTO" para mayor limpieza visual.
3.  **Creación de Gráfico de Barras:** Se añadió un gráfico de barras en la sección "10. AGROFORESTERÍA" para visualizar el rango de captura de CO₂.
4.  **Reemplazo por Gráfico Circular:** Atendiendo a una nueva solicitud, se sustituyó el gráfico de barras por un gráfico circular tipo dona, que representa el mismo rango de captura de CO₂ (600.000 a 900.000 toneladas) de una manera más visual y compacta, junto con su leyenda descriptiva.
5.  **Actualización del Blueprint:** Se ha documentado todo el proceso en este archivo.
