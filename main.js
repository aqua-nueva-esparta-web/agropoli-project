
document.addEventListener('DOMContentLoaded', () => {
    // Scroll effect for header
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Accordion for country cards
    const detailsElements = document.querySelectorAll('.countries-accordion details');

    detailsElements.forEach(details => {
        details.addEventListener('toggle', (event) => {
            if (event.target.open) {
                detailsElements.forEach(otherDetails => {
                    if (otherDetails !== event.target) {
                        otherDetails.open = false;
                    }
                });
            }
        });
    });
});
