/**
 * PLANO RECORRÊNCIA — App Principal
 * Navegação, WhatsApp, segurança e utilitários globais
 */

(function () {
    'use strict';

    /* ==========================================
       WHATSAPP — Configuração
       SUBSTITUIR PELO NÚMERO OFICIAL
       ========================================== */
    const whatsappNumber = '244XXXXXXXXX';
    const whatsappMessage = 'Olá! Gostaria de saber mais sobre o Plano Recorrência.';

    /* ==========================================
       SEGURANÇA — Sanitização de entradas
       ========================================== */

    /**
     * Remove caracteres perigosos de strings de formulário
     * @param {string} input - Valor bruto do input
     * @returns {string} Valor sanitizado
     */
    function sanitizeInput(input) {
        if (typeof input !== 'string') return '';

        return input
            .trim()
            .replace(/[<>"'&]/g, '')
            .slice(0, 500);
    }

    /**
     * Cria elemento de texto seguro (evita innerHTML)
     * @param {string} tag - Nome da tag HTML
     * @param {string} text - Conteúdo textual
     * @param {string} [className] - Classe CSS opcional
     * @returns {HTMLElement}
     */
    function createTextElement(tag, text, className) {
        const el = document.createElement(tag);
        el.textContent = text;
        if (className) el.className = className;
        return el;
    }

    /**
     * Exibe notificação toast sem usar innerHTML
     * @param {string} message - Mensagem a exibir
     * @param {'success'|'error'} type - Tipo de notificação
     */
    function showToast(message, type) {
        const toast = createTextElement('div', message, 'toast toast--' + type);
        document.body.appendChild(toast);

        setTimeout(function () {
            toast.style.animation = 'slideOutRight 0.4s ease';
            setTimeout(function () {
                toast.remove();
            }, 400);
        }, 3000);
    }

    /* ==========================================
       NAVEGAÇÃO — Menu mobile
       ========================================== */
    function initNavigation() {
        const menuToggle = document.getElementById('menuToggle');
        const navbarMenu = document.getElementById('navbarMenu');

        if (!menuToggle || !navbarMenu) return;

        menuToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            menuToggle.classList.toggle('active');
            navbarMenu.classList.toggle('active');
        });

        document.addEventListener('click', function (e) {
            if (!e.target.closest('.navbar-container')) {
                menuToggle.classList.remove('active');
                navbarMenu.classList.remove('active');
            }
        });

        highlightActiveNavLink();
    }

    /**
     * Destaca o link da página atual na navbar
     */
    function highlightActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(function (link) {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    /* ==========================================
       WHATSAPP — Botão flutuante
       ========================================== */
    function initWhatsAppButton() {
        const link = document.createElement('a');
        link.className = 'whatsapp-float';
        link.href = buildWhatsAppUrl();
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', 'Contactar via WhatsApp');

        link.appendChild(createWhatsAppIcon());
        document.body.appendChild(link);
    }

    function buildWhatsAppUrl() {
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const cleanNumber = whatsappNumber.replace(/\D/g, '');
        return 'https://wa.me/' + cleanNumber + '?text=' + encodedMessage;
    }

    function createWhatsAppIcon() {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z');

        svg.appendChild(path);
        return svg;
    }

    /* ==========================================
       LINKS EXTERNOS — Segurança rel
       ========================================== */
    function secureExternalLinks() {
        const externalLinks = document.querySelectorAll('a[href^="http"]');

        externalLinks.forEach(function (link) {
            if (!link.href.includes(window.location.hostname)) {
                link.setAttribute('rel', 'noopener noreferrer');
                if (!link.getAttribute('target')) {
                    link.setAttribute('target', '_blank');
                }
            }
        });
    }

    /* ==========================================
       FORMULÁRIOS — Sanitização automática
       ========================================== */
    function initFormSanitization() {
        const forms = document.querySelectorAll('form[data-sanitize]');

        forms.forEach(function (form) {
            form.addEventListener('submit', function (e) {
                const inputs = form.querySelectorAll('input[type="text"], input[type="email"], textarea');

                inputs.forEach(function (input) {
                    input.value = sanitizeInput(input.value);
                });
            });
        });
    }

    /* ==========================================
       INICIALIZAÇÃO
       ========================================== */
    document.addEventListener('DOMContentLoaded', function () {
        initNavigation();
        initWhatsAppButton();
        secureExternalLinks();
        initFormSanitization();
    });

    /* Exportar utilitários para outros módulos */
    window.PlanoRecorrencia = {
        sanitizeInput: sanitizeInput,
        showToast: showToast,
        createTextElement: createTextElement
    };
})();
