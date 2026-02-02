// JavaScript pour l'accordéon FAQ
document.addEventListener('DOMContentLoaded', () => {
    const faqToggles = document.querySelectorAll('.faq-toggle');

    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const content = toggle.nextElementSibling;
            const icon = toggle.querySelector('.faq-icon');

            if (content.style.maxHeight) {
                // Fermer
                content.style.maxHeight = null;
                content.style.paddingTop = '0px';
                content.style.paddingBottom = '0px';
                icon.style.transform = 'rotate(0deg)';
            } else {
                // Ouvrir
                content.style.maxHeight = content.scrollHeight + "px";
                content.style.paddingTop = '0px'; // Géré dans CSS
                content.style.paddingBottom = '1.5rem'; // 24px (p-6)
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });

    // JavaScript pour le menu burger mobile
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

    if (mobileMenuButton && mobileMenu) {
        // Toggle menu au clic sur le bouton
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('menu-open');
            mobileMenuButton.classList.toggle('active');
        });

        // Fermer le menu et faire défiler vers l'ancre au clic sur un lien
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');

                // Si c'est une ancre
                if (href.startsWith('#')) {
                    e.preventDefault();

                    // Fermer le menu
                    mobileMenu.classList.remove('menu-open');
                    mobileMenuButton.classList.remove('active');

                    // Faire défiler vers l'ancre avec un petit délai pour laisser le menu se fermer
                    setTimeout(() => {
                        const targetId = href.substring(1);
                        const targetElement = document.getElementById(targetId);

                        if (targetElement) {
                            const headerOffset = 80; // Hauteur du header sticky
                            const elementPosition = targetElement.getBoundingClientRect().top;
                            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                            window.scrollTo({
                                top: offsetPosition,
                                behavior: 'smooth'
                            });
                        }
                    }, 300);
                }
            });
        });
    }
});

// Dynamic Year Update
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();

    // Update elements with class "current-year"
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });

    // Update Title
    document.title = document.title.replace(/2025/g, currentYear);

    // Update Meta Tags (Description, Keywords, OG, Twitter)
    const metaTags = [
        'description',
        'keywords',
        'twitter:title',
        'twitter:description',
        'og:title',
        'og:description'
    ];

    metaTags.forEach(name => {
        const selector = `meta[name="${name}"], meta[property="${name}"]`;
        const element = document.querySelector(selector);
        if (element) {
            let content = element.getAttribute('content');
            if (content && content.includes('2025')) {
                element.setAttribute('content', content.replace(/2025/g, currentYear));
            }
        }
    });
});

