const elements = document.querySelectorAll(
  ".fade-in-left, .fade-in-right, .fade-in-up, .fade-in-up-card"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // play once
      }
    });
  },
  { threshold: 0.2 }
);

elements.forEach((el) => observer.observe(el));

const swiper = new Swiper(".swiper", {
  slidesPerView: "auto", // 🔑 required for fixed width
  spaceBetween: 9, // optional spacing
  loop: true,
  speed: 1000,
  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },
});

const swiper1 = new Swiper(".swiper1", {
  slidesPerView: "auto",
  spaceBetween: 9,
  loop: true,
  speed: 1000,

  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },

  a11y: false, // 🔥 THIS FIXES THE PAGE JUMP

  navigation: {
    nextEl: ".swiper1 .swiper-button-next",
    prevEl: ".swiper1 .swiper-button-prev",
  },

  pagination: {
    el: ".swiper1 .swiper-pagination",
    clickable: true,
  },
});

const swiper2 = new Swiper(".swiper2", {
  slidesPerView: "auto", // 🔑 required for fixed width
  spaceBetween: 9, // optional spacing
  loop: true,
  speed: 1000,
  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },
});

const swiper3 = new Swiper(".swiper3", {
    slidesPerView: "auto",
    spaceBetween: 14,
    loop: true,
    speed: 1000,
  
    autoplay: {
      delay: 1000,
      disableOnInteraction: false,
    },
  
    a11y: false, // 🔥 THIS FIXES THE PAGE JUMP
  
    navigation: {
      nextEl: ".swiper3 .swiper-button-next",
      prevEl: ".swiper3 .swiper-button-prev",
    },
  
    pagination: {
      el: ".swiper3 .swiper-pagination",
      clickable: true,
    },
  });

// ✅ MUST be first — disable browser scroll restore
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);
  
    /**
     * Create fade ScrollTrigger without breaking existing behavior
     */
    function createFadeTrigger({
      triggerSelector,
      targetSelector,
    }) {
      const tween = gsap.fromTo(
        targetSelector,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: "power2.out",
          paused: true,
        }
      );
  
      ScrollTrigger.create({
        trigger: triggerSelector,
        start: "top-=10 top",
  
        onEnter() {
          tween.vars.ease = "power2.out";
          tween.play();
        },
  
        onLeaveBack() {
          tween.vars.ease = "power2.in";
          tween.reverse();
        },
  
        onRefresh() {
          const el = document.querySelector(triggerSelector);
          if (!el) return;
  
          const top = el.getBoundingClientRect().top;
  
          // 🔥 explicit position check (unchanged behavior)
          if (top <= 10) {
            tween.progress(1);
          } else {
            tween.progress(0);
          }
        },
      });
    }
  
    /* ---------- GOLD ---------- */
    createFadeTrigger({
      triggerSelector: "#gold",
      targetSelector: ".gold-section-bg .gold-bg",
    });
  
    /* ---------- SILVER ---------- */
    createFadeTrigger({
      triggerSelector: "#silver",
      targetSelector: ".gold-section-bg .silver-bg",
    });
  });
  
  window.addEventListener("load", () => {
    // ✅ One clean refresh after everything loads
    ScrollTrigger.refresh();
  });
  