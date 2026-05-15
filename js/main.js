/**
 * Studio Aura — interações e sequência de scroll (GSAP + ScrollTrigger).
 * WhatsApp: atualize WHATSAPP_PATH com o número real (apenas dígitos, código do país).
 */
const WHATSAPP_PATH = "5511999999999";

(function () {
  "use strict";

  const qs = (sel, root) => (root || document).querySelector(sel);
  const qsa = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /** Referência ao ScrollTrigger da Build Sequence (sincronização após refresh). */
  let buildSequenceScrollTrigger = null;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function videoTimeFromProgress(video, scrollProgress) {
    const d = video.duration;
    if (!d || !isFinite(d) || d <= 0) return 0;
    const p = clamp01(scrollProgress);
    const inverted = 1 - p;
    const t = inverted * d;
    const eps = 1 / 60;
    return Math.min(Math.max(0, t), Math.max(0, d - eps));
  }

  function setupHeader() {
    const header = qs(".site-header");
    const navToggle = qs("[data-nav-toggle]");
    const siteNav = qs("[data-site-nav]");

    function setNavOpen(open) {
      if (!navToggle || !siteNav || !header) return;
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      siteNav.classList.toggle("is-open", open);
      header.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (navToggle && siteNav) {
      navToggle.addEventListener("click", () => {
        const open = navToggle.getAttribute("aria-expanded") !== "true";
        setNavOpen(open);
      });
      siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setNavOpen(false));
      });
    }

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 901px)").matches) {
        setNavOpen(false);
      }
    });
  }

  function setupReveal() {
    const revealEls = qsa("[data-reveal]");
    if ("IntersectionObserver" in window && revealEls.length) {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function setupBuildSequence() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
      return;
    }

    const section = qs("[data-build-sequence]");
    const stage = qs("[data-build-stage]");
    const video = qs("[data-build-video]");
    const steps = section ? qsa("[data-build-step]", section) : [];

    if (!section || !stage || !video || steps.length < 3) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const blocks = [steps[0], steps[1], steps[2]];
    let sequenceMounted = false;
    const MOUNT_FALLBACK_MS = 5000;

    function applyVideoFromScrollProgress(progress) {
      const d = video.duration;
      if (!d || !isFinite(d) || d <= 0) return;
      video.currentTime = videoTimeFromProgress(video, progress);
    }

    function snapVideoEndFrame() {
      const d = video.duration;
      if (d && isFinite(d)) {
        video.currentTime = 0;
      }
    }

    function snapVideoStartFrame() {
      const d = video.duration;
      if (d && isFinite(d)) {
        video.currentTime = Math.max(0, d - 1 / 60);
      }
    }

    function syncVideoToScrollTrigger() {
      if (!buildSequenceScrollTrigger) return;
      applyVideoFromScrollProgress(buildSequenceScrollTrigger.progress);
    }

    function mountBuildSequence() {
      if (sequenceMounted) return;
      sequenceMounted = true;

      const endScroll = () => "+=" + String(Math.round(window.innerHeight * 4));

      gsap.set(blocks, { visibility: "visible", autoAlpha: 0 });
      gsap.set(blocks[0], { x: -56, y: 28 });
      gsap.set(blocks[1], { x: 56, y: 28 });
      gsap.set(blocks[2], { x: -56, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "build-sequence",
          trigger: section,
          start: "center center",
          end: endScroll,
          pin: stage,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            applyVideoFromScrollProgress(self.progress);
          },
          onLeave: snapVideoEndFrame,
          onLeaveBack: snapVideoStartFrame,
        },
      });

      buildSequenceScrollTrigger = tl.scrollTrigger;

      tl.fromTo(
        blocks[0],
        { autoAlpha: 0, y: 28, x: -56 },
        { autoAlpha: 1, y: 0, x: 0, duration: 0.11, ease: "power2.out" },
        0
      );
      tl.to(blocks[0], { autoAlpha: 0, y: -22, ease: "power2.in", duration: 0.09 }, 0.15);

      tl.fromTo(
        blocks[1],
        { autoAlpha: 0, y: 32, x: 56 },
        { autoAlpha: 1, y: 0, x: 0, duration: 0.11, ease: "power2.out" },
        0.32
      );
      tl.to(blocks[1], { autoAlpha: 0, y: -22, ease: "power2.in", duration: 0.09 }, 0.47);

      tl.fromTo(
        blocks[2],
        { autoAlpha: 0, y: 32, x: -56 },
        { autoAlpha: 1, y: 0, x: 0, duration: 0.11, ease: "power2.out" },
        0.64
      );
      tl.to(blocks[2], { autoAlpha: 0, y: -18, ease: "power2.in", duration: 0.09 }, 0.79);

      tl.to({}, { duration: 0.12 }, 0.88);

      if (video.duration && isFinite(video.duration) && video.duration > 0) {
        snapVideoStartFrame();
        requestAnimationFrame(syncVideoToScrollTrigger);
      } else {
        video.addEventListener(
          "loadedmetadata",
          () => {
            snapVideoStartFrame();
            ScrollTrigger.refresh();
            requestAnimationFrame(syncVideoToScrollTrigger);
          },
          { once: true }
        );
      }

      ScrollTrigger.refresh();
      requestAnimationFrame(syncVideoToScrollTrigger);
    }

    if (video.readyState >= 1 && video.duration && isFinite(video.duration) && video.duration > 0) {
      mountBuildSequence();
    } else {
      video.addEventListener("loadedmetadata", mountBuildSequence, { once: true });
      window.setTimeout(() => {
        if (!sequenceMounted) {
          mountBuildSequence();
        }
      }, MOUNT_FALLBACK_MS);
    }

    ScrollTrigger.addEventListener("refresh", () => {
      syncVideoToScrollTrigger();
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
      requestAnimationFrame(syncVideoToScrollTrigger);
    });

    window.addEventListener("pageshow", () => {
      ScrollTrigger.refresh();
      requestAnimationFrame(syncVideoToScrollTrigger);
    });

    window.addEventListener("resize", () => {
      ScrollTrigger.refresh();
    });
  }

  function setupYearAndMedia() {
    const yearEl = qs("[data-year]");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const heroVideo = qs("[data-hero-video]");
    if (heroVideo && heroVideo.tagName === "VIDEO") {
      heroVideo.muted = true;
      heroVideo.play().catch(() => {});
    }

    const processWrap = qs(".process__media");
    const processVideo = qs("[data-process-video]");
    const processPlay = qs("[data-process-play]");

    if (processVideo && processPlay && processWrap) {
      processPlay.addEventListener("click", () => {
        processVideo.muted = true;
        processVideo.play().catch(() => {});
        processWrap.classList.add("is-playing");
      });
      processVideo.addEventListener("pause", () => {
        processWrap.classList.remove("is-playing");
      });
      processVideo.addEventListener("ended", () => {
        processWrap.classList.remove("is-playing");
      });
    }
  }

  function setupAboutFallback() {
    const aboutImg = qs("[data-about-img]");
    const aboutFallback = qs("[data-about-fallback]");

    function showAboutFallback() {
      if (aboutImg) aboutImg.style.display = "none";
      if (aboutFallback) aboutFallback.hidden = false;
    }

    if (aboutImg) {
      aboutImg.addEventListener("error", showAboutFallback, { once: true });
    }
  }

  function setupFormAndWa() {
    const form = qs("#form-contato");
    const formStatus = qs("[data-form-status]");

    function setFieldError(name, message) {
      const field = form ? form.querySelector(`[name="${name}"]`) : null;
      const err = form ? form.querySelector(`[data-error-for="${name}"]`) : null;
      if (field && field.closest(".field")) {
        field.closest(".field").classList.toggle("field--invalid", Boolean(message));
      }
      if (err) err.textContent = message || "";
    }

    function validateEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (formStatus) {
          formStatus.textContent = "";
          formStatus.classList.remove("is-error");
        }

        const nome = form.nome.value.trim();
        const email = form.email.value.trim();
        const tipo = form.tipo.value;

        let ok = true;
        setFieldError("nome", "");
        setFieldError("email", "");
        setFieldError("tipo", "");

        if (nome.length < 2) {
          setFieldError("nome", "Informe seu nome completo.");
          ok = false;
        }
        if (!validateEmail(email)) {
          setFieldError("email", "Informe um e-mail válido.");
          ok = false;
        }
        if (!tipo) {
          setFieldError("tipo", "Selecione o tipo de projeto.");
          ok = false;
        }

        if (!ok) return;

        const subject = encodeURIComponent("Nova solicitação — Studio Aura");
        const body = encodeURIComponent(
          `Nome: ${nome}\nE-mail: ${email}\nTipo de projeto: ${tipo}\n`
        );
        const mailto = `mailto:contato@studioaura.com.br?subject=${subject}&body=${body}`;

        if (formStatus) {
          formStatus.textContent = "";
          const lead = document.createTextNode("Pronto. ");
          const link = document.createElement("a");
          link.href = mailto;
          link.className = "form-status__link";
          link.textContent = "Abrir no seu e-mail";
          formStatus.appendChild(lead);
          formStatus.appendChild(link);
        }
        form.reset();
      });

      ["nome", "email", "tipo"].forEach((name) => {
        const input = form.querySelector(`[name="${name}"]`);
        if (!input) return;
        input.addEventListener("input", () => setFieldError(name, ""));
        input.addEventListener("change", () => setFieldError(name, ""));
      });
    }

    const waLink = document.querySelector('a[href*="wa.me"]');
    if (waLink && WHATSAPP_PATH) {
      try {
        const u = new URL(waLink.href);
        u.pathname = "/" + WHATSAPP_PATH;
        waLink.href = u.toString();
      } catch {
        /* ignore */
      }
    }
  }

  function setupLang() {
    const copy = {
      pt: {
        "hero.kicker": "São Paulo",
        "hero.title": "Arquitetura que Respira Elegância",
        "hero.lead":
          "Projetos silenciosos em sua sofisticação, com materiais nobres, luz estudada e proporção clássica — para quem valoriza o luxo discreto.",
        "hero.cta": "Solicitar orçamento",
      },
      en: {
        "hero.kicker": "São Paulo",
        "hero.title": "Architecture That Breathes Elegance",
        "hero.lead":
          "Visually quiet projects built from noble materials, studied light, and classical proportion — for those who value discreet luxury.",
        "hero.cta": "Request a proposal",
      },
    };

    const langSelect = qs("[data-lang-select]");
    if (!langSelect) return;

    langSelect.addEventListener("change", () => {
      const lang = langSelect.value === "en" ? "en" : "pt";
      qsa("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key && copy[lang] && copy[lang][key]) {
          el.textContent = copy[lang][key];
        }
      });
    });
  }

  function init() {
    setupHeader();
    setupReveal();
    setupBuildSequence();
    setupYearAndMedia();
    setupAboutFallback();
    setupFormAndWa();
    setupLang();
  }

  init();
})();
