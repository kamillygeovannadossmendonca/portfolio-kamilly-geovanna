
/* =========================================================
   KAMILLY GEOVANNA — ADVANCED ANIMATIONS
   Editorial Motion System
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // =====================================================
    // 01. CONFIGURAÇÕES GERAIS
    // =====================================================

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.matchMedia(
        "(max-width: 768px)"
    ).matches;

    const body = document.body;

    // =====================================================
    // 02. PREFERÊNCIA DE MOVIMENTO REDUZIDO
    // =====================================================

    if (prefersReducedMotion) {

        document.querySelectorAll(
            ".reveal, .reveal-left, .reveal-right"
        ).forEach(element => {
            element.classList.add("revealed", "active");
        });

        body.classList.add("page-loaded", "reduced-motion");

        return;
    }

    // =====================================================
    // 03. OBSERVADOR DE REVELAÇÃO
    // =====================================================

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "revealed",
                        "active"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -55px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // =====================================================
    // 04. ANIMAÇÕES ESCALONADAS
    // =====================================================

    const staggerGroups = [
        ".project-card",
        ".certificate-card",
        ".skill-card",
        ".education-card"
    ];

    staggerGroups.forEach(selector => {

        const elements = document.querySelectorAll(selector);

        elements.forEach((element, index) => {

            const delay = Math.min(index * 100, 500);

            element.style.setProperty(
                "--animation-delay",
                `${delay}ms`
            );

        });

    });

    // =====================================================
    // 05. ENTRADA DOS ELEMENTOS DO HERO
    // =====================================================

    const heroElements = document.querySelectorAll(
        ".hero-container, .hero-card, .hero-visual"
    );

    heroElements.forEach((element, index) => {

        element.style.animationDelay =
            `${index * 150}ms`;

    });

    // =====================================================
    // 06. MICROINTERAÇÕES DOS PROJETOS
    // =====================================================

    const projectCards = document.querySelectorAll(
        ".project-card"
    );

    if (!isMobile) {

        projectCards.forEach(card => {

            card.addEventListener("mouseenter", () => {
                card.classList.add("is-hovered");
            });

            card.addEventListener("mouseleave", () => {
                card.classList.remove("is-hovered");
            });

        });

    }

    // =====================================================
    // 07. MICROINTERAÇÕES DOS CERTIFICADOS
    // =====================================================

    const certificateCards = document.querySelectorAll(
        ".certificate-card"
    );

    if (!isMobile) {

        certificateCards.forEach(card => {

            card.addEventListener("mouseenter", () => {
                card.classList.add("is-hovered");
            });

            card.addEventListener("mouseleave", () => {
                card.classList.remove("is-hovered");
            });

        });

    }

    // =====================================================
    // 08. ROLAGEM SUAVE DOS LINKS INTERNOS
    // =====================================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            let target;

            try {
                target = document.querySelector(targetId);
            } catch {
                return;
            }

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    // =====================================================
    // 09. ELEMENTOS FLUTUANTES
    // =====================================================

    const floatingElements = document.querySelectorAll(
        ".floating, .floating-soft"
    );

    floatingElements.forEach((element, index) => {

        element.style.animationDelay =
            `${index * 250}ms`;

    });

    // =====================================================
    // 10. EFEITO DE MOVIMENTO DO MOUSE
    // =====================================================

    const interactiveCards = document.querySelectorAll(
        ".project-card, .certificate-card, .skill-card"
    );

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        interactiveCards.forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const mouseX = (x / rect.width) * 100;
                const mouseY = (y / rect.height) * 100;

                card.style.setProperty("--mouse-x", `${mouseX}%`);
                card.style.setProperty("--mouse-y", `${mouseY}%`);

            });

            card.addEventListener("mouseleave", () => {

                card.style.removeProperty("--mouse-x");
                card.style.removeProperty("--mouse-y");

            });

        });

    }

    // =====================================================
    // 11. ANIMAÇÃO DE ENTRADA DA PÁGINA
    // =====================================================

    requestAnimationFrame(() => {

        body.classList.add("page-loaded");

    });

    // =====================================================
    // 12. CONTROLE DE VISIBILIDADE DA ABA
    // =====================================================

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            body.classList.add("animations-paused");

        } else {

            body.classList.remove("animations-paused");

        }

    });

    // =====================================================
    // 13. FINALIZAÇÃO
    // =====================================================

    console.log(
        "%c KAMILLY GEOVANNA ",
        "background: #c77d91; color: white; padding: 8px 14px; font-weight: bold; letter-spacing: 2px;"
    );

    console.log(
        "%c Editorial Motion System carregado com sucesso.",
        "color: #c77d91; font-size: 12px;"
    );

});
