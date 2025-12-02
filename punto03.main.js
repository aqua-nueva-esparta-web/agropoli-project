document.addEventListener("DOMContentLoaded", function() {
    const header = document.querySelector('.main-header');
    let lastScrollTop = 0;

    // --- Animación del encabezado al hacer scroll ---
    window.addEventListener("scroll", function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollTop > lastScrollTop && scrollTop > header.offsetHeight) {
            // Scroll hacia abajo
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll hacia arriba
            header.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; 
    });

    // --- Funcionalidad para las tarjetas de países ---
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (isDesktop) {
        const countryCards = document.querySelectorAll('.country-card');
        
        countryCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.open = true;
            });
            
            card.addEventListener('mouseleave', () => {
                card.open = false;
            });
        });
    }
    // En dispositivos móviles, se mantiene el comportamiento predeterminado de clic en el elemento <details>.
});
