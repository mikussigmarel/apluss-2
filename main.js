// ============================================================
//  APLUSS 2 — main.js
//  Libraries: GSAP 3.12 + ScrollTrigger, tsParticles Slim 3
// ============================================================

"use strict";

// ---- Register GSAP Plugins ----
gsap.registerPlugin(ScrollTrigger);

// ============================================================
//  NAVBAR — scroll effect + hamburger menu
// ============================================================
const navbar     = document.getElementById("navbar");
const hamburger  = document.getElementById("hamburger");
const navLinks   = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
}, { passive: true });

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
  
  if (isOpen) {
    const links = navLinks.querySelectorAll("a, button");
    if (links.length) links[0].focus();
  } else {
    hamburger.focus();
  }
});

navLinks.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    navLinks.classList.remove("open");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    hamburger.focus();
    return;
  }
  
  if (e.key === "Tab" && navLinks.classList.contains("open")) {
    const focusable = navLinks.querySelectorAll("a, button");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      hamburger.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      hamburger.focus();
    }
  }
});

navLinks.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

// ============================================================
//  TSPARTICLES — Fire Ember Background
// ============================================================
(async () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof tsParticles === "undefined" || prefersReducedMotion) return;

  const pJS = await tsParticles.load({
    id: "particles-js",
    options: {
      fullScreen: { enable: false },
      background:  { color: { value: "transparent" } },
      fpsLimit: 60,
      particles: {
        number: {
          value: 55,
          density: { enable: true, area: 900 }
        },
        color: {
          value: ["#e63946", "#f4a261", "#ffd166", "#ef233c", "#ff8c00"]
        },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.08, max: 0.65 },
          animation: {
            enable: true,
            speed: 0.6,
            minimumValue: 0.05,
            sync: false
          }
        },
        size: {
          value: { min: 1, max: 4.5 },
          animation: {
            enable: true,
            speed: 1.5,
            minimumValue: 0.5,
            sync: false
          }
        },
        move: {
          enable: true,
          direction: "top",
          random: true,
          straight: false,
          speed: { min: 0.4, max: 1.8 },
          outModes: { default: "out", top: "out" },
          warp: false,
          gravity: { enable: false }
        }
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: "repulse" },
          resize: true
        },
        modes: {
          repulse: { distance: 80, duration: 0.4 }
        }
      },
      detectRetina: true
    }
  });

  if (pJS) {
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          pJS.play();
        } else {
          pJS.pause();
        }
      });
    }, { threshold: 0 });
    
    const heroEl = document.getElementById("hero");
    if (heroEl) {
      heroObserver.observe(heroEl);
    }
  }
})();

// ============================================================
//  HERO ENTRANCE ANIMATION
// ============================================================
const heroTl = gsap.timeline({ delay: 0.3, defaults: { ease: "power3.out" } });

heroTl
  .fromTo(".hero-badge",
    { opacity: 0, y: 24, scale: 0.95 },
    { opacity: 1, y: 0,  scale: 1, duration: 0.7 })
  .fromTo(".hero-title",
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 0.95 }, "-=0.35")
  .fromTo(".hero-subtitle",
    { opacity: 0, y: 32 },
    { opacity: 1, y: 0, duration: 0.85 }, "-=0.55")
  .fromTo(".hero-actions",
    { opacity: 0, y: 22 },
    { opacity: 1, y: 0, duration: 0.7 }, "-=0.45")
  .fromTo(".hero-scroll",
    { opacity: 0 },
    { opacity: 1, duration: 0.6 }, "-=0.2");

// ============================================================
//  SCROLL ANIMATION HELPER
// ============================================================
function scrollReveal(selector, overrides = {}) {
  const defaults = {
    fromVars:    { opacity: 0, y: 42 },
    toVars:      { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" },
    stagger:     0.12,
    triggerStart: "top 87%",
    once:        true
  };

  const cfg = Object.assign({}, defaults, overrides);
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  elements.forEach((el, i) => {
    gsap.fromTo(el, cfg.fromVars, {
      ...cfg.toVars,
      delay: cfg.stagger * i,
      scrollTrigger: {
        trigger: el,
        start: cfg.triggerStart,
        toggleActions: "play none none none",
        once: cfg.once
      }
    });
  });
}

// ============================================================
//  SECTION SCROLL ANIMATIONS
// ============================================================

// Section headers
scrollReveal(".section-header", { fromVars: { opacity: 0, y: 28 }, stagger: 0 });

// Stats
scrollReveal(".stat-item", { fromVars: { opacity: 0, y: 36 }, stagger: 0.1 });

// O nas — left/right split
gsap.fromTo(".o-nas-content",
  { opacity: 0, x: -52 },
  { opacity: 1, x: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".o-nas-content", start: "top 84%", toggleActions: "play none none none" }
  }
);
gsap.fromTo(".o-nas-visual",
  { opacity: 0, x: 52 },
  { opacity: 1, x: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: ".o-nas-visual", start: "top 84%", toggleActions: "play none none none" }
  }
);
scrollReveal(".feature-item", { fromVars: { opacity: 0, x: -20 }, stagger: 0.1, triggerStart: "top 90%" });

// Strażacy cards — stagger with scale
scrollReveal(".strazak-card", { fromVars: { opacity: 0, y: 60, scale: 0.96 }, stagger: 0.14 });

// Oferta
scrollReveal(".category-title", { fromVars: { opacity: 0, y: 20 }, stagger: 0.08 });
scrollReveal(".oferta-card",    { fromVars: { opacity: 0, y: 28 }, stagger: 0.07 });
scrollReveal(".oferta-cta-block", { fromVars: { opacity: 0, y: 30 }, stagger: 0 });

// Dlaczego My
scrollReveal(".dlaczego-card", { fromVars: { opacity: 0, y: 48, scale: 0.95 }, stagger: 0.12 });

// Certyfikaty
scrollReveal(".certyfikat-badge", { fromVars: { opacity: 0, y: 34, scale: 0.93 }, stagger: 0.13 });

// Kontakt — left/right
gsap.fromTo(".kontakt-info",
  { opacity: 0, x: -44 },
  { opacity: 1, x: 0, duration: 0.95, ease: "power3.out",
    scrollTrigger: { trigger: ".kontakt-wrapper", start: "top 82%", toggleActions: "play none none none" }
  }
);
gsap.fromTo(".kontakt-form",
  { opacity: 0, x: 44 },
  { opacity: 1, x: 0, duration: 0.95, ease: "power3.out",
    scrollTrigger: { trigger: ".kontakt-wrapper", start: "top 82%", toggleActions: "play none none none" }
  }
);

// Footer
gsap.fromTo(".footer-grid > *",
  { opacity: 0, y: 32 },
  { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
    scrollTrigger: { trigger: ".footer-grid", start: "top 90%", toggleActions: "play none none none" }
  }
);

// ============================================================
//  ANIMATED COUNTERS
// ============================================================
document.querySelectorAll(".stat-number").forEach(counter => {
  const target = parseInt(counter.dataset.target, 10);
  const suffix = counter.dataset.suffix || "+";

  ScrollTrigger.create({
    trigger: counter,
    start: "top 84%",
    once: true,
    onEnter() {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.2,
        ease: "power2.out",
        onUpdate() {
          counter.textContent = Math.round(obj.val) + suffix;
        },
        onComplete() {
          counter.textContent = target + suffix;
        }
      });
    }
  });
});

// ============================================================
//  ACTIVE NAV LINK HIGHLIGHT ON SCROLL
// ============================================================
const allSections = document.querySelectorAll("section[id]");
const allNavLinks = document.querySelectorAll(".nav-link");

const observerOptions = {
  root: null,
  rootMargin: "-180px 0px -50% 0px",
  threshold: 0
};

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const current = entry.target.getAttribute("id");
      allNavLinks.forEach(link => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${current}`);
      });
    }
  });
}, observerOptions);

allSections.forEach(section => navObserver.observe(section));

// ============================================================
//  FORM HANDLING
// ============================================================
const form       = document.getElementById("kontaktForm");
const submitBtn  = document.getElementById("submitBtn");
const formSuccess = document.getElementById("formSuccess");

function showFieldError(field) {
  const target = field.type === "checkbox" ? field.parentElement : field;
  target.style.borderColor = "var(--primary)";
  target.style.boxShadow   = "0 0 0 3px rgba(230, 57, 70, 0.18)";
  gsap.fromTo(target, { x: -6 }, { x: 0, duration: 0.4, ease: "elastic.out(1, 0.5)" });

  setTimeout(() => {
    target.style.borderColor = "";
    target.style.boxShadow   = "";
  }, 3500);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Honeypot check
  const honey = form.querySelector('input[name="_honey"]');
  if (honey && honey.value) {
    // Silent success for bots
    formSuccess.style.display = "flex";
    formSuccess.classList.add("show");
    form.reset();
    return;
  }

  // Validation
  const requiredFields = form.querySelectorAll("[required]");
  let isValid = true;

  requiredFields.forEach(field => {
    const empty = field.type === "checkbox" ? !field.checked : !field.value.trim();
    if (empty) {
      showFieldError(field);
      isValid = false;
    }
  });

  if (!isValid) return;

  // Email format check
  const emailField = form.querySelector("#email");
  if (emailField && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
    showFieldError(emailField);
    return;
  }

  // Simulate sending (replace with actual endpoint)
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin" aria-hidden="true"></i> Wysyłanie...';

  await new Promise(resolve => setTimeout(resolve, 1600));

  // Success state
  gsap.to(submitBtn, {
    opacity: 0, y: -10, duration: 0.3,
    onComplete() {
      submitBtn.style.display = "none";
      formSuccess.classList.add("visible");
      form.reset();
    }
  });

  // Reset after 6s
  setTimeout(() => {
    formSuccess.classList.remove("visible");
    submitBtn.style.display = "";
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i> Wyślij Wiadomość';
    gsap.fromTo(submitBtn, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
  }, 6000);
});

// ============================================================
//  MICRO-INTERACTIONS — Card glow on hover (Strażacy section)
// ============================================================
document.querySelectorAll(".strazak-card").forEach(card => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  
  card.addEventListener("mousemove", (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
    const y      = ((e.clientY - rect.top)  / rect.height - 0.5) * 12;
    gsap.to(card, { rotateX: -y, rotateY: x, duration: 0.4, ease: "power2.out", transformPerspective: 800 });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
  });
});

// (Visual flame pulse removed as HTML was replaced with static image)

// ============================================================
//  REFRESH SCROLLTRIGGER on load/resize
// ============================================================
window.addEventListener("load", () => ScrollTrigger.refresh());

// ============================================================
//  COOKIE BANNER LOGIC
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  const cookieBanner = document.getElementById("cookieConsent");
  const btnAccept = document.getElementById("btnAcceptCookies");
  const btnDecline = document.getElementById("btnDeclineCookies");

  if (!cookieBanner || !btnAccept || !btnDecline) return;

  const cookieConsent = localStorage.getItem("cookieConsent");

  if (!cookieConsent) {
    // Show banner after a slight delay
    setTimeout(() => {
      cookieBanner.classList.add("show");
    }, 1500);
  } else if (cookieConsent === "accepted") {
    // Load tracking scripts here if needed
    // initAnalytics();
  }

  btnAccept.addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "accepted");
    cookieBanner.classList.remove("show");
    // Load tracking scripts
    // initAnalytics();
  });

  btnDecline.addEventListener("click", () => {
    localStorage.setItem("cookieConsent", "declined");
    cookieBanner.classList.remove("show");
  });

  const openCookiesBtn = document.getElementById("openCookiesBtn");
  if (openCookiesBtn) {
    openCookiesBtn.addEventListener("click", () => {
      cookieBanner.classList.add("show");
    });
  }
});

// ============================================================
//  MAGNETIC BUTTONS (GSAP)
// ============================================================
if (typeof gsap !== "undefined" && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const magnets = document.querySelectorAll(".btn");
  
  magnets.forEach((btn) => {
    let bound = null;
    
    btn.addEventListener("mouseenter", () => {
      bound = btn.getBoundingClientRect();
    });
    
    btn.addEventListener("mousemove", (e) => {
      if (!bound) bound = btn.getBoundingClientRect();
      const x = e.clientX - (bound.left + bound.width / 2);
      const y = e.clientY - (bound.top + bound.height / 2);
      
      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: "power2.out"
      });
    });
    
    btn.addEventListener("mouseleave", () => {
      bound = null;
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
    });
  });
}
