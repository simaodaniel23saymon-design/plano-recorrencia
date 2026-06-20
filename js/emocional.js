/**
 * PLANO RECORRÊNCIA — Vida Emocional
 * Filtro de categorias e interações
 */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initCategoryFilter();
        initCategoryCards();
    });

    /**
     * Permite filtrar vídeos por categoria ao clicar nos cartões
     */
    function initCategoryFilter() {
        const categoryCards = document.querySelectorAll('.category-card[data-category]');
        const videoSections = document.querySelectorAll('.videos-section[data-category]');

        if (categoryCards.length === 0) return;

        categoryCards.forEach(function (card) {
            card.addEventListener('click', function () {
                const category = card.getAttribute('data-category');

                categoryCards.forEach(function (c) {
                    c.classList.remove('active');
                });
                card.classList.add('active');

                videoSections.forEach(function (section) {
                    const sectionCategory = section.getAttribute('data-category');
                    if (category === 'all' || sectionCategory === category) {
                        section.style.display = 'block';
                        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                        section.style.display = 'none';
                    }
                });
            });
        });
    }

    /**
     * Animação de entrada dos cartões de categoria
     */
    function initCategoryCards() {
        const cards = document.querySelectorAll('.category-card');

        cards.forEach(function (card, index) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(15px)';

            setTimeout(function () {
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
})();
