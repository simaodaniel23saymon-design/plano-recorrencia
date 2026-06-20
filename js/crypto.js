/**
 * PLANO RECORRÊNCIA — Cripto & Trading
 * Interações específicas da página de corretoras
 */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initBrokerCards();
    });

    /**
     * Animação suave ao expandir cartões de corretoras
     */
    function initBrokerCards() {
        const brokerCards = document.querySelectorAll('.broker-card');

        brokerCards.forEach(function (card, index) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';

            setTimeout(function () {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }
})();
