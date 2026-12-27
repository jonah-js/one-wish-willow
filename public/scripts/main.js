import { shopConfig } from "./config.js";

const { stripePaymentUrl } = shopConfig;

document.querySelectorAll("[data-buy-link]").forEach((element) => {
  element.href = stripePaymentUrl;
});

document.querySelectorAll(".thumb").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const container = button.closest(".shop-thumbs-row, .gallery-thumbs");
    if (container) {
      container.querySelectorAll(".thumb").forEach((thumb) => thumb.classList.remove("is-active"));
    } else {
      document.querySelectorAll(".thumb").forEach((thumb) => thumb.classList.remove("is-active"));
    }
    button.classList.add("is-active");

    const targetImg = container?.closest(".shop-hero-media")?.querySelector("#heroProductImage") 
      || document.querySelector("#galleryImage, #heroProductImage");
    const newSrc = button.dataset.heroImage || button.dataset.image;
    if (!targetImg || !newSrc) return;

    targetImg.classList.add("is-changing");
    window.setTimeout(() => {
      targetImg.src = newSrc;
      targetImg.classList.remove("is-changing");
    }, 180);
  });
});

initMobileNav();
initStickyCta();
initScrollReveal();
initHeaderScroll();

function initMobileNav() {
  const toggle = document.querySelector("#navToggle");
  const nav = document.querySelector("#mobileNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    });
  });
}

function initStickyCta() {
  const sticky = document.querySelector("#stickyCta");
  const hero = document.querySelector(".hero");
  if (!sticky || !hero) return;

  const observer = new IntersectionObserver(([entry]) => {
    sticky.classList.toggle("is-visible", !entry.isIntersecting);
  }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });

  observer.observe(hero);
}

function initHeaderScroll() {
  const header = document.querySelector("#siteHeader");
  if (!header) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initScrollReveal() {
  const heroReveals = document.querySelectorAll("[data-reveal='hero']");
  heroReveals.forEach((element, index) => {
    window.setTimeout(() => element.classList.add("is-visible"), 120 + index * 110);
  });

  const scrollReveals = document.querySelectorAll(".reveal:not([data-reveal='hero'])");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -48px 0px" });

  scrollReveals.forEach((element, index) => {
    element.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
    observer.observe(element);
  });
}
