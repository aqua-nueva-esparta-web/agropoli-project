
# Blueprint: Capitalimprese Interactive Project Map

## 1. Overview

This project is an interactive, single-page web application designed to showcase Capitalimprese's global development projects. It provides a visually engaging and informative overview of initiatives in various countries, with a modern and professional design. The interface is designed to be intuitive, responsive, and aesthetically pleasing, incorporating interactive elements to enhance the user experience.

## 2. Project Details

### 2.1. Style and Design

*   **Color Palette:** The design uses a professional and earthy color palette, with a dark olive green (`--primary-color`), a terracotta accent (`--accent-color`), and a creamy off-white (`--secondary-bg`).
*   **Typography:** The site uses the "Poppins" font, which is clean, modern, and highly readable.
*   **Background:** A high-quality, fixed background image of a world map provides a thematic and visually appealing backdrop.
*   **Layout:** The layout is clean and spacious, with a container that centers the content and provides ample padding. The design is fully responsive and adapts to different screen sizes.
*   **3D Effects & Animations:**
    *   **3D Title Effect:** A special style applied to all main titles using layered `text-shadow` properties to create an illusion of depth.
    *   **Interactive Tilt:** All cards and content sections feature a 3D tilt effect on hover, creating a sense of depth and interactivity.
    *   **Smooth Accordion:** The country card details unfold with a smooth, "harmonic" animation, controlled by CSS transitions on `max-height` and `opacity`.

### 2.2. Features

*   **Header:**
    *   A sticky header that appears on scroll-up, maximizing screen real estate.
    *   A simple and clean logo text.
*   **Hero Section:**
    *   A prominent hero section with a large, 3D title and a subtitle that clearly communicates the purpose of the site.
*   **Interactive Country Cards:**
    *   On desktop, country cards expand on hover to reveal project details. On mobile, they function with a standard touch/click.
    *   The expansion is individual to each card; hovering one does not affect the layout of others in the same row.
    *   All cards maintain a uniform height for a clean, aligned grid, regardless of content length.
*   **Country Detail Pages:**
    *   Each country has a dedicated detail page with comprehensive information about the project.
    *   These pages feature a consistent layout, iconography, and a "back" button for easy navigation.
*   **Logo Carousel:**
    *   An infinite-scrolling carousel of partner logos (ForKenia, Decarbonika, Capitalimprese), which pauses on hover. The animation is calibrated to provide a seamless loop.

## 3. Current Task: Refine Card Interactions and Update Logo Carousel

### 3.1. Plan

The goal was to improve the user experience by refining the hover effect on the country cards and updating the partner logos in the carousel to reflect the primary project partners.

### 3.2. Steps

1.  **Isolate Card Expansion:**
    *   Modified `.countries-accordion` in `style.css` by changing `align-items: stretch` to `align-items: start`. This crucial change prevented the entire row from expanding when hovering over a single card, isolating the effect.

2.  **Standardize Card Height:**
    *   Addressed a side effect of the previous fix by setting a `min-height` on the `.summary-content` class. This ensured all cards have a uniform initial height for a visually balanced and professional grid.

3.  **Implement Smooth Accordion Animation:**
    *   Added a CSS `transition` to the `.details-content` class to animate `max-height` and `opacity`. This transformed the abrupt appearance of details into a smooth, "harmonic" deployment effect as requested.

4.  **Update Carousel Logos:**
    *   Replaced the existing logos in `index.html` with the three new provided logos: ForKenia, Decarbonika, and Capitalimprese. Duplicated the set to facilitate the infinite scroll.

5.  **Recalibrate Carousel Animation:**
    *   Adjusted the `width` of `.carousel-track` and the `transform` value within the `@keyframes scroll` rule in `style.css`. This recalibration was necessary to match the new number of logos and ensure the infinite loop remains seamless and visually correct.

6.  **Finalize Blueprint:**
    *   Updated this `blueprint.md` file to thoroughly document the completed refinements and the project's current state.
