/**
 * Rakamanda Maheswara Rao - Portfolio Controller
 * Vanilla JS logic for typing roles, scroll navigation, skill bars, category filters, project modals, and contact form handling.
 */

document.addEventListener("DOMContentLoaded", () => {
  initTypingEffect();
  initNavigation();
  initMobileMenu();
  initSkillBars();
  initSkillFilters();
  initProjectFilters();
  initProjectModal();
  initStatsCounter();
  initBackToTop();
});

/* 1. Hero Typing Animation Effect */
function initTypingEffect() {
  const typingElement = document.querySelector(".typing-text");
  if (!typingElement) return;

  const roles = [
    "Android Developer (Kotlin & Compose)",
    "Cross-Platform Mobile Engineer",
    "Python Full-Stack Developer",
    "Java & Linux Systems Specialist"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 90;
  const deleteSpeed = 45;
  const pauseEnd = 2000;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(type, pauseEnd);
      return;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(type, isDeleting ? deleteSpeed : typeSpeed);
  }

  type();
}

/* 2. Scroll Spy Navigation & Active Section Highlight */
function initNavigation() {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.5)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px",
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${activeId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* 3. Mobile Navigation Drawer Toggle */
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navLinkItems = document.querySelectorAll(".nav-link");

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    toggleBtn.classList.toggle("open");
  });

  navLinkItems.forEach(item => {
    item.addEventListener("click", () => {
      navLinks.classList.remove("active");
      toggleBtn.classList.remove("open");
    });
  });
}

/* 4. Animated Skill Bars Observer */
function initSkillBars() {
  const skillCards = document.querySelectorAll(".skill-card");
  if (!skillCards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fillBar = entry.target.querySelector(".progress-bar-fill");
        if (fillBar) {
          const targetPct = fillBar.getAttribute("data-pct") || "80%";
          fillBar.style.width = targetPct;
        }
      }
    });
  }, { threshold: 0.2 });

  skillCards.forEach(card => observer.observe(card));
}

/* 5. Skill Category Filtering */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll(".skills-filter .filter-btn");
  const skillCards = document.querySelectorAll(".skills-grid .skill-card");

  if (!filterBtns.length || !skillCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      skillCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterVal === "all" || category.includes(filterVal)) {
          card.style.display = "block";
          setTimeout(() => { card.style.opacity = "1"; card.style.transform = "translateY(0)"; }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(10px)";
          setTimeout(() => { card.style.display = "none"; }, 200);
        }
      });
    });
  });
}

/* 6. Project Category Filtering */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll(".projects-filter .filter-btn");
  const projectCards = document.querySelectorAll(".projects-grid .project-card");

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterVal === "all" || category.includes(filterVal)) {
          card.style.display = "flex";
          setTimeout(() => { card.style.opacity = "1"; card.style.transform = "translateY(0)"; }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(10px)";
          setTimeout(() => { card.style.display = "none"; }, 200);
        }
      });
    });
  });
}

/* 7. Interactive Project Details Modal */
function initProjectModal() {
  const modalBackdrop = document.querySelector(".modal-backdrop");
  const modalCloseBtn = document.querySelector(".modal-close");
  const modalTitle = document.querySelector("#modal-title");
  const modalDesc = document.querySelector("#modal-desc");
  const modalTech = document.querySelector("#modal-tech");
  const modalGithub = document.querySelector("#modal-github");
  const openModalBtns = document.querySelectorAll(".btn-open-modal");

  if (!modalBackdrop) return;

  openModalBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const card = btn.closest(".project-card");
      if (!card) return;

      const title = card.querySelector(".project-title")?.textContent || "Project Details";
      const desc = card.querySelector(".project-desc")?.textContent || "";
      const techHtml = card.querySelector(".project-tech")?.innerHTML || "";
      const githubUrl = card.querySelector("a[href*='github.com']")?.getAttribute("href") || "https://github.com/Maheswara660";

      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalTech) modalTech.innerHTML = techHtml;
      if (modalGithub) modalGithub.setAttribute("href", githubUrl);

      modalBackdrop.classList.add("active");
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", () => modalBackdrop.classList.remove("active"));
  }

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove("active");
    }
  });
}

/* 8. Counter Animation for Key Metrics */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll(".stat-number");
  if (!statNumbers.length) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute("data-target") || "0", 10);
          const suffix = stat.getAttribute("data-suffix") || "";
          let count = 0;
          const step = Math.max(1, Math.ceil(target / 35));

          const timer = setInterval(() => {
            count += step;
            if (count >= target) {
              count = target;
              clearInterval(timer);
            }
            stat.textContent = `${count}${suffix}`;
          }, 35);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsContainer = document.querySelector(".stats-grid");
  if (statsContainer) observer.observe(statsContainer);
}



/* 9. Back To Top Floating Button */
function initBackToTop() {
  const backToTopBtn = document.querySelector(".back-to-top");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.style.opacity = "1";
      backToTopBtn.style.pointerEvents = "auto";
    } else {
      backToTopBtn.style.opacity = "0";
      backToTopBtn.style.pointerEvents = "none";
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
