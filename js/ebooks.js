/**
 * PLANO RECORRÊNCIA — E-Books e Guias
 * Interações da página de e-books
 */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initEbookCards();
        trackEbookDownloads();
    });

    /**
     * Animação de entrada dos cartões de e-books
     */
    function initEbookCards() {
        const ebookCards = document.querySelectorAll('.ebook-card');

        ebookCards.forEach(function (card, index) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';

            setTimeout(function () {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 120);
        });
    }

    /**
     * Feedback visual ao clicar em download/abrir e-book
     */
    function trackEbookDownloads() {
        const downloadLinks = document.querySelectorAll('.ebook-card .btn');

        downloadLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.PlanoRecorrencia) {
                    window.PlanoRecorrencia.showToast('A abrir e-book...', 'success');
                }
            });
        });
    }
})();
