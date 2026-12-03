
/* =====================================================
   KAMILLY GEOVANNA — EDITORIAL PORTFOLIO
   MAIN JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const body = document.body;

    const preloader = document.querySelector(".preloader");
    const header = document.querySelector(".header");
    const progressBar = document.querySelector(".scroll-progress");
    const backToTop = document.querySelector(".back-to-top");

    /* =====================================================
       1. PRELOADER
    ===================================================== */

    function hidePreloader() {
        if (!preloader || preloader.classList.contains("loaded")) return;

        preloader.classList.add("loaded");

        window.setTimeout(() => {
            preloader.remove();
        }, 800);
    }

    if (preloader) {
        if (document.readyState === "complete") {
            hidePreloader();
        } else {
            window.addEventListener("load", hidePreloader, { once: true });
            window.setTimeout(hidePreloader, 4000);
        }
    }

    /* =====================================================
       2. MENU MOBILE
    ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");
    const navLinks = document.querySelectorAll(".nav-link");

    function closeMenu() {
        if (!menuToggle || !navigation) return;

        menuToggle.classList.remove("active");
        navigation.classList.remove("active");
        body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            const isOpen = !navigation.classList.contains("active");

            menuToggle.classList.toggle("active", isOpen);
            navigation.classList.toggle("active", isOpen);
            body.classList.toggle("menu-open", isOpen);

            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 850) closeMenu();
        });
    }

    /* =====================================================
       3. CABEÇALHO
    ===================================================== */

    function updateHeader() {
        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 40);
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    /* =====================================================
       4. BARRA DE PROGRESSO
    ===================================================== */

    function updateScrollProgress() {
        if (!progressBar) return;

        const totalHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = totalHeight > 0
            ? (window.scrollY / totalHeight) * 100
            : 0;

        progressBar.style.width = `${progress}%`;
    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    window.addEventListener("resize", updateScrollProgress);
    updateScrollProgress();

    /* =====================================================
       5. VOLTAR AO TOPO
    ===================================================== */

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        function updateBackToTop() {
            backToTop.classList.toggle("visible", window.scrollY > 500);
        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();
    }

    /* =====================================================
       6. TEMA CLARO E ESCURO
    ===================================================== */

    const themeToggle = document.querySelector(".theme-toggle");

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem("portfolio-theme");
    } catch (error) {
        console.warn("Não foi possível acessar o tema salvo.");
    }

    function applyTheme(theme) {
        const isDark = theme === "dark";

        body.classList.toggle("dark-theme", isDark);
        body.classList.toggle("light-theme", !isDark);

        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-label",
                isDark ? "Ativar tema claro" : "Ativar tema escuro"
            );

            themeToggle.setAttribute("aria-pressed", String(isDark));
        }
    }

    const initialTheme = savedTheme ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light");

    applyTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const newTheme = body.classList.contains("dark-theme")
                ? "light"
                : "dark";

            applyTheme(newTheme);

            try {
                localStorage.setItem("portfolio-theme", newTheme);
            } catch (error) {
                console.warn("Não foi possível salvar a preferência de tema.");
            }
        });
    }

    /* =====================================================
       7. ANIMAÇÕES DE ENTRADA
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -50px 0px"
        });

        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });
    }

    /* =====================================================
       8. CONTADORES ANIMADOS
    ===================================================== */

    const counters = document.querySelectorAll("[data-count]");

    function animateCounter(counter) {
        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 4);

            counter.textContent = Math.floor(target * eased);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    /* =====================================================
       9. BARRAS DE HABILIDADES
    ===================================================== */

    const skillBars = document.querySelectorAll(".skill-progress");

    if ("IntersectionObserver" in window) {
        const skillObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const bar = entry.target;
                const percentage = Number(bar.dataset.progress);

                if (Number.isFinite(percentage)) {
                    bar.style.width = `${Math.min(percentage, 100)}%`;
                }

                observer.unobserve(bar);
            });
        }, { threshold: 0.3 });

        skillBars.forEach(bar => skillObserver.observe(bar));
    }

    /* =====================================================
       10. FILTRO DE PROJETOS
    ===================================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            projectCards.forEach(card => {
                const category = card.dataset.category;

                const shouldShow =
                    filter === "all" || category === filter;

                card.classList.toggle("hidden", !shouldShow);
            });
        });
    });

    /* =====================================================
       11. LIGHTBOX — CERTIFICADOS E IMAGENS
    ===================================================== */

    const lightbox = document.querySelector(".lightbox");
    const lightboxImage = document.querySelector(".lightbox-image");
    const lightboxClose = document.querySelector(".lightbox-close");

    const lightboxTriggers = document.querySelectorAll("[data-lightbox]");

    function openLightbox(source, alt = "") {
        if (!lightbox || !lightboxImage || !source) return;

        lightboxImage.src = source;
        lightboxImage.alt = alt;

        lightbox.classList.add("active");
        body.classList.add("lightbox-open");

        if (lightboxClose) lightboxClose.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;

        lightbox.classList.remove("active");
        body.classList.remove("lightbox-open");

        if (lightboxImage) {
            lightboxImage.src = "";
            lightboxImage.alt = "";
        }
    }

    lightboxTriggers.forEach(trigger => {
        trigger.addEventListener("click", event => {
            event.preventDefault();

            const source =
                trigger.dataset.lightbox ||
                trigger.getAttribute("src");

            const alt =
                trigger.getAttribute("alt") ||
                "Imagem ampliada";

            openLightbox(source, alt);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeLightbox();
    });

    /* =====================================================
       12. FORMULÁRIO DE CONTATO
    ===================================================== */

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = contactForm.querySelector('[name="name"]');
            const email = contactForm.querySelector('[name="email"]');
            const subject = contactForm.querySelector('[name="subject"]');
            const message = contactForm.querySelector('[name="message"]');

            const formName = name?.value.trim() || "";
            const formEmail = email?.value.trim() || "";
            const formSubject =
                subject?.value.trim() || "Contato pelo portfólio";
            const formMessage = message?.value.trim() || "";

            if (!formName || !formEmail || !formMessage) {
                alert("Por favor, preencha os campos obrigatórios.");
                return;
            }

            const recipient = contactForm.dataset.email;

            if (!recipient) {
                alert("O formulário ainda precisa ser configurado.");
                return;
            }

            const emailBody = [
                `Nome: ${formName}`,
                `E-mail: ${formEmail}`,
                "",
                formMessage
            ].join("\n");

            const mailtoLink =
                `mailto:${recipient}?subject=${encodeURIComponent(formSubject)}&body=${encodeURIComponent(emailBody)}`;

            window.location.href = mailtoLink;
        });
    }

    /* =====================================================
       13. ANO AUTOMÁTICO
    ===================================================== */

    const currentYear = document.querySelector("[data-current-year]");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* =====================================================
       14. CURSOR PERSONALIZADO
    ===================================================== */

    const cursor = document.querySelector(".custom-cursor");
    const cursorFollower = document.querySelector(".cursor-follower");

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (cursor && cursorFollower && hasFinePointer) {
        document.addEventListener("mousemove", event => {
            cursor.style.left = `${event.clientX}px`;
            cursor.style.top = `${event.clientY}px`;

            cursorFollower.style.left = `${event.clientX}px`;
            cursorFollower.style.top = `${event.clientY}px`;
        });

        const interactiveElements = document.querySelectorAll(
            "a, button, input, textarea, select, [data-cursor-hover]"
        );

        interactiveElements.forEach(element => {
            element.addEventListener("mouseenter", () => {
                cursor.classList.add("hover");
                cursorFollower.classList.add("hover");
            });

            element.addEventListener("mouseleave", () => {
                cursor.classList.remove("hover");
                cursorFollower.classList.remove("hover");
            });
        });
    } else {
        if (cursor) cursor.style.display = "none";
        if (cursorFollower) cursorFollower.style.display = "none";
    }

    /* =====================================================
       15. EFEITO DE DIGITAÇÃO
    ===================================================== */

    const typingElement = document.querySelector("[data-typing]");

    if (typingElement) {
        const phrases = (typingElement.dataset.typing || "")
            .split("|")
            .map(phrase => phrase.trim())
            .filter(Boolean);

        if (phrases.length > 0) {
            let phraseIndex = 0;
            let characterIndex = 0;
            let deleting = false;

            function typeEffect() {
                const currentPhrase = phrases[phraseIndex];

                characterIndex += deleting ? -1 : 1;

                typingElement.textContent =
                    currentPhrase.substring(0, characterIndex);

                let delay = deleting ? 45 : 85;

                if (!deleting && characterIndex === currentPhrase.length) {
                    deleting = true;
                    delay = 1500;
                } else if (deleting && characterIndex === 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    delay = 350;
                }

                window.setTimeout(typeEffect, delay);
            }

            typeEffect();
        }
    }

    /* =====================================================
       16. EFEITO PARALLAX
    ===================================================== */

    const parallaxElements = document.querySelectorAll("[data-parallax]");

    if (parallaxElements.length > 0 && hasFinePointer) {
        window.addEventListener("scroll", () => {
            const scrollPosition = window.scrollY;

            parallaxElements.forEach(element => {
                const speed = Number(element.dataset.parallax) || 0.15;
                const offset = scrollPosition * speed;

                element.style.transform =
                    `translate3d(0, ${offset}px, 0)`;
            });
        }, { passive: true });
    }

    /* =====================================================
       17. MICROINTERAÇÕES DOS CARDS
    ===================================================== */

    const interactiveCards = document.querySelectorAll(
        ".project-card, .certificate-card, .skill-card, .education-card"
    );

    interactiveCards.forEach(card => {
        card.addEventListener("pointermove", event => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        });
    });

    /* =====================================================
       18. NAVEGAÇÃO ATIVA
    ===================================================== */

    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window && navLinks.length) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                navLinks.forEach(link => {
                    const isActive =
                        link.getAttribute("href") === `#${entry.target.id}`;

                    link.classList.toggle("active", isActive);
                });
            });
        }, {
            threshold: 0,
            rootMargin: "-35% 0px -55% 0px"
        });

        sections.forEach(section => sectionObserver.observe(section));
    }

    /* =====================================================
       19. REDUÇÃO DE MOVIMENTO
    ===================================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        document.documentElement.classList.add("reduced-motion");
    }

    /* =====================================================
       20. ROLAGEM SUAVE
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });
        });
    });

    /* =====================================================
       21. FINALIZAÇÃO
    ===================================================== */

    console.log(
        "%cPORTFÓLIO KAMILLY GEOVANNA",
        "color: #d66b9a; font-size: 18px; font-weight: bold;"
    );

    console.log(
        "%cJavaScript carregado com sucesso!",
        "color: #8b6fc1; font-size: 12px;"
    );
});
