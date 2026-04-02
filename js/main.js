// Helper to select elements
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const header = $("#header");
  const nav = $("#nav");
  const navToggle = $("#navToggle");
  const backToTop = $("#backToTop");
  const themeToggle = $("#themeToggle");
  const preloader = $("#preloader");
  const yearSpan = $("#year");
  const heroParticles = $("#heroParticles");

  /* =====================
     Preloader
     ===================== */
  window.setTimeout(() => {
    if (preloader) {
      preloader.classList.add("hidden");
    }
  }, 800);

  /* =====================
     Year in footer
     ===================== */
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* =====================
     Header scroll & back to top
     ===================== */
  const handleScrollState = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("scrolled", y > 10);
    }
    if (backToTop) {
      backToTop.classList.toggle("visible", y > 500);
    }
  };

  handleScrollState();
  window.addEventListener("scroll", handleScrollState);

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* =====================
     Mobile nav
     ===================== */
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      navToggle.classList.toggle("active", isOpen);
    });

    // Close nav on link click (mobile)
    $$(".nav-list a", nav).forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.classList.remove("active");
      });
    });
  }

  /* =====================
     Theme toggle (dark / light)
     ===================== */
  const THEME_KEY = "portfolio-theme";

  const applyTheme = (theme) => {
    if (theme === "light") {
      body.classList.remove("dark-theme");
      body.classList.add("light-theme");
    } else {
      body.classList.remove("light-theme");
      body.classList.add("dark-theme");
    }
  };

  const savedTheme = window.localStorage.getItem(THEME_KEY);
  if (savedTheme) {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = body.classList.contains("dark-theme");
      const nextTheme = isDark ? "light" : "dark";
      applyTheme(nextTheme);
      window.localStorage.setItem(THEME_KEY, nextTheme);
    });
  }

  /* =====================
     Typed text effect
     ===================== */
  const typedTextEl = $("#typedText");
  const typedCursorEl = $("#typedCursor");
  const phrases = ["& Creative Artist", "& UI/UX Enthusiast", "& Problem Solver"];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingTimer;

  const type = () => {
    if (!typedTextEl) return;
    const currentPhrase = phrases[phraseIndex];
    const currentText = currentPhrase.substring(0, charIndex);
    typedTextEl.innerHTML = currentText;

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingTimer = setTimeout(type, 1200);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    charIndex += isDeleting ? -1 : 1;
    const delay = isDeleting ? 60 : 110;
    typingTimer = setTimeout(type, delay);
  };

  if (typedTextEl && typedCursorEl) {
    type();
  }

  /* =====================
     Particle background (hero)
     ===================== */
  if (heroParticles) {
    const createParticle = () => {
      const particle = document.createElement("span");
      particle.className = "particle";

      const size = Math.random() * 3 + 2;
      const left = Math.random() * 100;
      const duration = Math.random() * 6 + 4;
      const delay = Math.random() * 4;
      const topOffset = 30 + Math.random() * 40;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.bottom = `${-topOffset}px`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;

      heroParticles.appendChild(particle);

      setTimeout(() => {
        heroParticles.removeChild(particle);
      }, (duration + delay + 1) * 1000);
    };

    // Initial batch
    for (let i = 0; i < 22; i += 1) {
      setTimeout(createParticle, i * 180);
    }

    // Continuous
    setInterval(createParticle, 400);
  }

  /* =====================
     Scroll reveal (Intersection Observer)
     ===================== */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Animate skill bars when about section enters view
  const skillFills = $$(".skill-bar-fill");
  if (skillFills.length) {
    const skillsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skillFills.forEach((bar) => {
              const target = bar.getAttribute("data-skill");
              if (target) {
                bar.style.width = `${target}%`;
              }
            });
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.3,
      }
    );
    const aboutSection = $("#about");
    if (aboutSection) skillsObserver.observe(aboutSection);
  }

  /* =====================
     Projects modal
     ===================== */
  const modal = $("#projectModal");
  const modalTitle = $("#modalTitle");
  const modalDescription = $("#modalDescription");
  const modalDetails = $("#modalDetails");
  const modalClose = $("#modalClose");

  const PROJECT_DATA = {
    1: {
      title: "Creative Portfolio Website",
      description:
        "A fully responsive portfolio experience featuring glassmorphism, dark/light mode, smooth scroll animations, and an optimized layout for all devices.",
      details: [
        "Built with semantic HTML, modern CSS, and vanilla JavaScript.",
        "Custom intersection-based scroll animations and micro-interactions.",
        "Responsive layout designed mobile-first.",
      ],
    },
    2: {
      title: "Minimalist E-commerce Concept",
      description:
        "A conceptual storefront that focuses on product storytelling, clean typography, and a distraction-free shopping experience.",
      details: [
        "Product grid, details view, and cart preview interactions.",
        "Emphasis on visual hierarchy and whitespace.",
        "Reusable UI components ready to be integrated into back-end.",
      ],
    },
    3: {
      title: "Dashboard & Analytics UI",
      description:
        "A data visualization dashboard concept with panels, filters, and interactive elements for exploring metrics.",
      details: [
        "Card-based layout with responsive grid system.",
        "Supports chart widgets, KPI tiles, and tabbed content.",
        "Designed for easy integration with charting libraries.",
      ],
    },
  };

  const openModal = (id) => {
    if (!modal || !PROJECT_DATA[id]) return;
    const data = PROJECT_DATA[id];

    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    modalDetails.innerHTML = "";
    data.details.forEach((d) => {
      const li = document.createElement("li");
      li.textContent = d;
      modalDetails.appendChild(li);
    });

    modal.classList.add("open");
    body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    body.style.overflow = "";
  };

  $$(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-project");
      if (id) openModal(id);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    $(".modal-backdrop", modal)?.addEventListener("click", closeModal);

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  /* =====================
     Contact form validation
     ===================== */
  const contactForm = $("#contactForm");
  const formStatus = $("#formStatus");

  const showError = (fieldName, message) => {
    const errorEl = $(`.error-message[data-for="${fieldName}"]`);
    if (errorEl) errorEl.textContent = message;
  };

  const clearErrors = () => {
    $$(".error-message").forEach((el) => (el.textContent = ""));
  };

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).toLowerCase());

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();
      if (formStatus) {
        formStatus.textContent = "";
        formStatus.classList.remove("success", "error");
      }

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      let hasError = false;

      if (!name) {
        showError("name", "Please enter your name.");
        hasError = true;
      } else if (name.length < 2) {
        showError("name", "Name should be at least 2 characters.");
        hasError = true;
      }

      if (!email) {
        showError("email", "Please enter your email.");
        hasError = true;
      } else if (!isValidEmail(email)) {
        showError("email", "Please enter a valid email address.");
        hasError = true;
      }

      if (!message) {
        showError("message", "Please enter a message.");
        hasError = true;
      } else if (message.length < 10) {
        showError("message", "Message should be at least 10 characters.");
        hasError = true;
      }

      if (hasError) {
        if (formStatus) {
          formStatus.textContent = "Please correct the highlighted fields.";
          formStatus.classList.add("error");
        }
        return;
      }

      // Demo success (replace with real submission if needed)
      if (formStatus) {
        formStatus.textContent =
          "Thank you! Your message has been validated (demo only).";
        formStatus.classList.add("success");
      }
      contactForm.reset();
    });
  }
});document.getElementById('githubProject1')?.addEventListener('click', function () {
  window.open('https://github.com/elkoubai2004/elkoubai2004', '_blank');
});

document.getElementById('githubProject2')?.addEventListener('click', function () {
  window.open('https://github.com/elkoubai2004/Myportfolio', '_blank');
});

document.getElementById('githubProject3')?.addEventListener('click', function () {
  window.open('https://github.com/elkoubai2004/myApp', '_blank');
});


