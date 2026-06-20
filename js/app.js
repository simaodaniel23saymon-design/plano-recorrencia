/**
 * PLANO RECORRÊNCIA — App Principal
 * Navegação, WhatsApp, segurança e utilitários globais
 */

(function () {
    'use strict';

    /* ==========================================
       WHATSAPP — Configuração
    
       ========================================== */
    const whatsappNumber = '+55 19 99925-4166';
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
        const icon = document.createElement('i');
        icon.className = 'fa-brands fa-whatsapp';
        icon.setAttribute('aria-hidden', 'true');
        return icon;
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
