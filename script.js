document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("enquiryModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalProjectLabel = document.getElementById("modalProjectLabel");
  const projectInput = document.getElementById("projectInput");
  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const playTourBtn = document.getElementById("playTourBtn");

  let pendingBrochure = "";
  let modalShownOnce = false;

  function openModal(projectName, brochureUrl = "") {
    modalShownOnce = true;
    pendingBrochure = brochureUrl;
    modalProjectLabel.textContent = `Project: ${projectName}`;
    projectInput.value = projectName;
    formStatus.textContent = "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  // Auto-open enquiry popup after 15 seconds if not already opened
  setTimeout(() => {
    if (!modalShownOnce && !modal.classList.contains("open")) {
      openModal("General Consultation");
    }
  }, 15000);

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-open-modal='enquiry']").forEach((btn) => {
    btn.addEventListener("click", () => {
      const project = btn.getAttribute("data-project") || "General Consultation";
      const brochure = btn.getAttribute("data-brochure") || "";
      openModal(project, brochure);
    });
  });

  if (playTourBtn) {
    playTourBtn.addEventListener("click", () => {
      openModal("Shantigram Township Walkthrough & Brochure");
    });
  }

  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(enquiryForm);
    const name = formData.get("name");
    if (pendingBrochure) {
      formStatus.textContent = `Thank you, ${name}! Opening your brochure now...`;
      window.open(pendingBrochure, "_blank", "noopener,noreferrer");
      pendingBrochure = "";
    } else {
      formStatus.textContent = `Thank you, ${name}. Our Toree Property advisor will contact you shortly.`;
    }
    enquiryForm.reset();
    setTimeout(closeModal, 2200);
  });

  const contactPageForm = document.getElementById("contactPageForm");
  const contactFormStatus = document.getElementById("contactFormStatus");
  if (contactPageForm && contactFormStatus) {
    contactPageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactPageForm);
      const name = formData.get("name");
      contactFormStatus.textContent = `Thank you, ${name}! We will get back to you asap.`;
      contactPageForm.reset();
    });
  }

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Hero vertical slide-down auto-carousel
  const slides = document.querySelectorAll("#heroSlider .showcase-slide");
  const showcaseTitle = document.getElementById("showcaseTitle");
  const showcaseLocation = document.getElementById("showcaseLocation");
  const showcasePrice = document.getElementById("showcasePrice");
  const showcaseEnquireBtn = document.getElementById("showcaseEnquireBtn");

  function updateShowcaseDetails(slide) {
    if (!slide) return;
    const title = slide.getAttribute("data-title") || "";
    const location = slide.getAttribute("data-location") || "";
    const price = slide.getAttribute("data-price") || "";
    if (showcaseTitle) showcaseTitle.textContent = title;
    if (showcaseLocation) showcaseLocation.textContent = `📍 ${location}`;
    if (showcasePrice) showcasePrice.textContent = price;
    if (showcaseEnquireBtn) showcaseEnquireBtn.setAttribute("data-project", title);
  }

  if (slides.length > 1) {
    let currentIndex = 0;
    setInterval(() => {
      const currentSlide = slides[currentIndex];
      const nextIndex = (currentIndex + 1) % slides.length;
      const nextSlide = slides[nextIndex];

      // Reset next slide below without transition, then animate up from bottom
      nextSlide.style.transition = "none";
      nextSlide.classList.remove("is-exiting");
      nextSlide.style.transform = "translateY(100%)";
      void nextSlide.offsetWidth; // force reflow
      nextSlide.style.transition = "";
      nextSlide.style.transform = "";

      currentSlide.classList.remove("is-active");
      currentSlide.classList.add("is-exiting");

      nextSlide.classList.add("is-active");
      updateShowcaseDetails(nextSlide);

      setTimeout(() => {
        currentSlide.classList.remove("is-exiting");
      }, 900);

      currentIndex = nextIndex;
    }, 3500);
  }

  // Turn the Key scroll-driven animation
  const turnKeySection = document.getElementById("turnKeySection");
  const keyGroup = document.getElementById("keyGroup");
  const lockGroup = document.getElementById("lockGroup");
  const clickFlash = document.getElementById("clickFlash");
  const revealCircle = document.getElementById("revealCircle");
  const keyWelcome = document.getElementById("keyWelcome");
  const keyProgressBar = document.getElementById("keyProgressBar");
  const tickMarksGroup = document.getElementById("tickMarks");

  if (turnKeySection && tickMarksGroup) {
    // Generate 12 tick marks between r=166 and r=190
    const ticks = [];
    for (let i = 0; i < 12; i++) {
      const deg = i * 30;
      const rad = (deg * Math.PI) / 180;
      const x1 = 800 + Math.cos(rad) * 166;
      const y1 = 450 + Math.sin(rad) * 166;
      const x2 = 800 + Math.cos(rad) * 190;
      const y2 = 450 + Math.sin(rad) * 190;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", x1.toFixed(2));
      line.setAttribute("y1", y1.toFixed(2));
      line.setAttribute("x2", x2.toFixed(2));
      line.setAttribute("y2", y2.toFixed(2));
      line.setAttribute("stroke", "#f0d08a");
      line.setAttribute("stroke-width", "3.5");
      line.setAttribute("stroke-linecap", "round");
      line.setAttribute("opacity", "0.2");
      tickMarksGroup.appendChild(line);
      ticks.push({ el: line, deg });
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      if (lockGroup) lockGroup.setAttribute("opacity", "0");
      if (revealCircle) revealCircle.setAttribute("r", "1500");
      if (keyWelcome) keyWelcome.style.opacity = "1";
      if (keyProgressBar) keyProgressBar.style.width = "100%";
    } else {
      let targetP = 0;
      let currentP = 0;
      let rafId = null;
      let lastTime = performance.now();
      let isVisible = false;

      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
      const smoothstep = (t) => t * t * (3 - 2 * t);

      function computeTargetProgress() {
        const rect = turnKeySection.getBoundingClientRect();
        const scrollable = turnKeySection.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return 0;
        return clamp(-rect.top / scrollable, 0, 1);
      }

      function render(p) {
        if (keyProgressBar) {
          keyProgressBar.style.width = `${(p * 100).toFixed(2)}%`;
        }

        // p 0 -> 0.5: rotate key 0 -> 90 deg
        const rotT = smoothstep(clamp(p / 0.5, 0, 1));
        const angle = rotT * 90;
        if (keyGroup) {
          keyGroup.setAttribute("transform", `rotate(${angle.toFixed(2)}, 800, 450)`);
        }

        // Light each tick as key passes it
        ticks.forEach(({ el, deg }) => {
          el.setAttribute("opacity", angle >= deg ? "1" : "0.2");
        });

        // p 0.50 -> 0.58: gold radial flash peaking at 0.52
        if (clickFlash) {
          let flashOp = 0;
          if (p >= 0.5 && p <= 0.58) {
            flashOp = p <= 0.52 ? (p - 0.5) / 0.02 : 1 - (p - 0.52) / 0.06;
          }
          clickFlash.setAttribute("opacity", clamp(flashOp, 0, 1).toFixed(3));
        }

        // p 0.52 -> 0.66: fade lock out while scaling up to 1.3x
        if (lockGroup) {
          const fadeT = clamp((p - 0.52) / 0.14, 0, 1);
          const scale = 1 + fadeT * 0.3;
          const opacity = 1 - fadeT;
          lockGroup.setAttribute("transform", `translate(800,450) scale(${scale.toFixed(3)})`);
          lockGroup.setAttribute("opacity", opacity.toFixed(3));
        }

        // p 0.58 -> 1.0: circular mask r 0 -> 1500
        if (revealCircle) {
          const maskT = smoothstep(clamp((p - 0.58) / 0.42, 0, 1));
          revealCircle.setAttribute("r", (maskT * 1500).toFixed(1));
        }

        // p 0.86 -> 0.96: fade in "Welcome home."
        if (keyWelcome) {
          const welcomeT = clamp((p - 0.86) / 0.1, 0, 1);
          keyWelcome.style.opacity = welcomeT.toFixed(3);
        }
      }

      function tick(now) {
        const dt = Math.min((now - lastTime) / 16.667, 3);
        lastTime = now;
        targetP = computeTargetProgress();
        const diff = targetP - currentP;
        if (Math.abs(diff) > 0.0005) {
          currentP += diff * (1 - Math.pow(0.88, dt));
          render(currentP);
        }

        if (isVisible) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible && rafId === null) {
              lastTime = performance.now();
              rafId = requestAnimationFrame(tick);
            }
          });
        },
        { threshold: 0 }
      );

      observer.observe(turnKeySection);
    }
  }

  // Aggressive scroll-in transitions for sections and cards
  const revealTargets = document.querySelectorAll(
    ".about-section .about-content, .about-section .about-visual, .properties-section .section-head, .project-card, .featured-section .featured-content, .featured-section .featured-visual, .latest-section .section-head, .latest-card, .get-in-touch-visual, .get-in-touch-card, .site-footer .footer-grid"
  );

  if (revealTargets.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach((el, idx) => {
      el.classList.add("reveal-item");
      if (el.classList.contains("project-card") || el.classList.contains("latest-card")) {
        el.style.transitionDelay = `${(idx % 3) * 90}ms`;
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }
});
