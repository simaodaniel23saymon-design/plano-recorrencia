/**
 * PLANO RECORRÊNCIA — Cripto & Trading
 * Abas por corretora + navegação
 */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initBrokerTabs();
        initBrokerCards();
    });

    function initBrokerTabs() {
        const navLinks = document.querySelectorAll('.brokers-nav-link');
        const panels = document.querySelectorAll('.broker-panel');
        const hint = document.getElementById('brokersHint');

        if (navLinks.length === 0 || panels.length === 0) return;

        function showBroker(brokerId) {
            panels.forEach(function (panel) {
                panel.classList.toggle('active', panel.getAttribute('data-broker') === brokerId);
            });

            navLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('data-broker') === brokerId);
            });

            if (hint) {
                hint.style.display = 'none';
            }
        }

        navLinks.forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                const brokerId = link.getAttribute('data-broker');
                if (brokerId) showBroker(brokerId);
            });
        });

        /* Abrir corretora via hash (#dooprime) */
        const hash = window.location.hash.replace('#', '');
        const validIds = Array.from(panels).map(function (p) { return p.getAttribute('data-broker'); });

        if (hash && validIds.indexOf(hash) !== -1) {
            showBroker(hash);
        } else {
            showBroker(panels[0].getAttribute('data-broker'));
        }
    }

    function initBrokerCards() {
        const panels = document.querySelectorAll('.broker-panel');

        panels.forEach(function (panel, index) {
            panel.style.opacity = '0';
            panel.style.transform = 'translateY(10px)';

            setTimeout(function () {
                panel.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                panel.style.opacity = '1';
                panel.style.transform = 'translateY(0)';
            }, index * 80);
        });
    }
})();
