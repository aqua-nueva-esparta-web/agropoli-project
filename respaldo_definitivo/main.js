document.addEventListener('DOMContentLoaded', function () {
    const countryCards = document.querySelectorAll('.country-card');

    // Función para manejar el despliegue en hover para pantallas grandes
    const handleHover = (e) => {
        if (window.innerWidth > 768) { // Solo activa el hover en pantallas de más de 768px (escritorio)
            if (e.type === 'mouseenter') {
                e.currentTarget.open = true;
            } else if (e.type === 'mouseleave') {
                e.currentTarget.open = false;
            }
        }
    };

    countryCards.forEach(card => {
        card.addEventListener('mouseenter', handleHover);
        card.addEventListener('mouseleave', handleHover);
    });

    // El comportamiento de clic nativo del <details> seguirá funcionando en móviles
});
