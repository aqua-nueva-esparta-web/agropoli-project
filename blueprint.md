
# Blueprint del Proyecto: AGROPOLI & DECARBONIKA

## 1. Descripción General

Este proyecto es una página de aterrizaje (landing page) institucional y profesional para la propuesta de cooperación técnico-financiera "AGROPOLI & DECARBONIKA". Su objetivo es presentar de manera clara, moderna y visualmente atractiva la información clave del programa a potenciales socios e inversores, como el Grupo Banco Mundial.

## 2. Diseño, Estilo y Apariencia

El diseño busca transmitir profesionalismo, sostenibilidad y una visión moderna.

- **Fondo General:** Se utiliza una imagen de alta calidad (`https://i.imgur.com/0eooUNx.png`) que se mantiene fija en el fondo, cubriendo toda la pantalla para dar una sensación inmersiva.
- **Paleta de Colores:**
    - **Primario (Verde Oliva):** `#283618` - Usado en el footer y en los títulos de las tarjetas de país.
    - **Fondo Secundario (Blanco Roto):** `#FEFDF6`
    - **Acento (Terracota):** `#BC6C25` - Para destacar títulos en las tarjetas de socios y detalles internos.
    - **Fondo de Tarjetas:** `rgba(255, 255, 255, 0.95)` para las tarjetas de socios y países.
    - **Fondo Bloques de Texto:** `rgba(40, 54, 24, 0.92)` (Verde oscuro semitransparente) para las secciones de texto inferiores, garantizando alto contraste.
- **Tipografía:** Se utiliza la fuente 'Poppins' de Google Fonts.
- **Contraste de Texto:** Los títulos principales (`<h1>`) y los de las secciones (`<h2>`) tienen un efecto `text-shadow` para garantizar una legibilidad perfecta. El texto en los bloques inferiores es blanco para contrastar con su fondo oscuro.
- **Tarjetas:** Las tarjetas tienen esquinas redondeadas (`border-radius`), un borde sutil y una sombra que se intensifica al pasar el cursor (`:hover`).

## 3. Estructura y Funcionalidades

La página está estructurada en secciones semánticas para una fácil navegación y comprensión.

1.  **`<header class="main-header">` - Encabezado:**
    - Es "pegajoso" (`position: sticky`), permaneciendo visible.
    - Contiene el logo/título del programa.

2.  **`<section id="hero">` - Sección Principal:**
    - Titular de gran impacto y subtítulo descriptivo.

3.  **`<section id="partners">` - Socios Estratégicos:**
    - Rejilla (grid) responsiva con tres tarjetas informativas.

4.  **`<section id="countries">` - Programa Multinacional (Acordeón Interactivo):**
    - Rejilla de tarjetas de países, cada una funcionando como un acordeón (`<details>`).
    - Toda la tarjeta (imagen y texto) es el área de clic para expandir/contraer.
    - Imágenes correspondientes a cada país.

5.  **`<section id="finance">` y `<section id="profiles">` - Secciones de Texto:**
    - Bloques informativos con un fondo oscuro semitransparente y texto blanco para máxima legibilidad.
    - Se ha añadido separación adicional entre ellos para mejorar el flujo visual.

6.  **`<footer class="main-footer">` - Pie de Página:**
    - Pie de página simple con el color primario de fondo.

## 4. Historial de Cambios y Puntos de Restauración

### Punto de Restauración: `punto01`

- **Descripción:** Este es el primer punto de restauración guardado. El diseño visual principal está consolidado y se considera estable.
- **Estado de los archivos:** Se han creado copias de seguridad `index.html.punto01` y `style.css.punto01`.
- **Cambios clave hasta este punto:**
    - Se ha corregido el espaciado entre las secciones de países y las de financiación.
    - Se ha unificado el estilo de los bloques de texto inferiores (`#finance` y `#profiles`), dándoles un fondo verde oscuro semitransparente y texto blanco para mejorar la legibilidad y el contraste.
    - Se ha añadido un margen inferior a la sección de financiación para separarla visualmente de la siguiente.
- **Para restaurar:** Si se solicita "vuelve a punto01", se deben restaurar los archivos desde sus respectivas copias de seguridad (`.punto01`).
