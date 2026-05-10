// Edit this block to configure site content.
window.EFREI_CONFIG = {
  contact: {
    email: "contact-info@efrei.fr",
    phone: "+33 1 23 45 67 89",
    address: "30-32 avenue de la Republique, 94800 Villejuif",
    hours: "Lun - Ven, 9h00 - 18h00",
    pressEmail: "presse@efrei.fr"
  },
  admissions: {
    email: "admissions@efrei.fr",
    phone: "+33 1 23 45 67 90"
  },
  alternance: {
    email: "alternance@efrei.fr",
    coach: "Nadia Belkacem"
  },
  responsables: {
    data: "Marie Duval",
    cyber: "Sarah Benard",
    dev: "Karim Diallo"
  },
  stats: {
    partners: "180+",
    projects: "250+",
    alumni: "7000+"
  },
  data: {
    stack: ["Python", "SQL", "Spark", "Power BI", "TensorFlow", "Airflow"]
  },
  clubs: [
    "AI Club",
    "Cyber Club",
    "Web Studio",
    "Robotics Lab",
    "Game Dev"
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".reading-progress")) {
    const progress = document.createElement("div");
    progress.className = "reading-progress";
    document.body.prepend(progress);
  }

  const progressBar = document.querySelector(".reading-progress");
  const updateProgress = () => {
    if (!progressBar) {
      return;
    }
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, percent)}%`;
  };

  window.addEventListener("scroll", updateProgress);
  updateProgress();

  const mainContent = document.querySelector("main");
  if (mainContent && !mainContent.id) {
    mainContent.id = "main-content";
  }

  if (!document.querySelector(".skip-link")) {
    const skipLink = document.createElement("a");
    skipLink.className = "skip-link";
    skipLink.href = "#main-content";
    skipLink.textContent = "Aller au contenu";
    document.body.prepend(skipLink);
  }

  const config = window.EFREI_CONFIG || {};
  const resolveConfig = (path) =>
    path.split(".").reduce((acc, key) => (acc ? acc[key] : undefined), config);

  document.querySelectorAll("[data-config]").forEach((node) => {
    const value = resolveConfig(node.getAttribute("data-config") || "");
    if (value !== undefined && value !== null) {
      node.textContent = value;
    }
  });

  document.querySelectorAll("[data-config-list]").forEach((node) => {
    const list = resolveConfig(node.getAttribute("data-config-list") || "");
    if (Array.isArray(list)) {
      node.innerHTML = "";
      list.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        node.appendChild(li);
      });
    }
  });
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".site-nav");
  const navGroups = [];

  if (navMenu) {
    const path = window.location.pathname;
    const isSubpage = /\/(formations|equipe|contact|vie-etudiante)\//.test(path);
    const prefix = isSubpage ? "../" : "";
    const currentFile = path.split("/").pop() || "index.html";

    const groupDefinitions = [
      {
        label: "Cours et formations",
        href: `${prefix}formations.html`,
        links: [
          { label: "Accueil formations", href: `${prefix}formations.html` },
          { label: "Parcours Ingenieur", href: `${prefix}formations/parcours-ingenieur.html` },
          { label: "Parcours Data", href: `${prefix}formations/parcours-data.html` },
          { label: "Parcours Cybersecurite", href: `${prefix}formations/parcours-cybersecurite.html` },
          { label: "Alternance", href: `${prefix}formations/alternance.html` },
          { label: "FAQ Admissions", href: `${prefix}formations/faq-admissions.html` }
        ]
      },
      {
        label: "Equipe enseignante",
        href: `${prefix}equipe.html`,
        links: [
          { label: "Accueil equipe", href: `${prefix}equipe.html` },
          { label: "Profils par pole", href: `${prefix}equipe/profils-par-pole.html` },
          { label: "Intervenants", href: `${prefix}equipe/intervenants.html` },
          { label: "Vacataires", href: `${prefix}equipe/vacataires.html` },
          { label: "Responsables de parcours", href: `${prefix}equipe/responsables-parcours.html` }
        ]
      },
      {
        label: "Vie etudiante",
        href: `${prefix}vie-etudiante.html`,
        links: [
          { label: "Accueil vie etudiante", href: `${prefix}vie-etudiante.html` },
          { label: "Associations", href: `${prefix}vie-etudiante/associations.html` },
          { label: "Hackathons", href: `${prefix}vie-etudiante/hackathons.html` },
          { label: "Temoignages", href: `${prefix}vie-etudiante/temoignages.html` },
          { label: "Projets etudiants", href: `${prefix}vie-etudiante/projets-etudiants.html` },
          { label: "Galerie", href: `${prefix}vie-etudiante/galerie.html` }
        ]
      },
      {
        label: "Contact / A propos",
        href: `${prefix}contact.html`,
        links: [
          { label: "Accueil contact", href: `${prefix}contact.html` },
          { label: "FAQ", href: `${prefix}contact/faq.html` },
          { label: "Mentions legales", href: `${prefix}contact/mentions-legales.html` },
          { label: "Acces campus", href: `${prefix}contact/acces-campus.html` },
          { label: "Presse", href: `${prefix}contact/presse.html` }
        ]
      }
    ];

    navMenu.innerHTML = "";

    const homeLink = document.createElement("a");
    homeLink.href = `${prefix}index.html`;
    homeLink.textContent = "Accueil";
    if (currentFile === "index.html") {
      homeLink.setAttribute("aria-current", "page");
    }
    navMenu.appendChild(homeLink);

    groupDefinitions.forEach((group) => {
      const navGroup = document.createElement("div");
      navGroup.className = "nav-group";

      const groupLink = document.createElement("a");
      groupLink.href = group.href;
      groupLink.className = "nav-group-link";
      groupLink.textContent = group.label;
      if (group.href.split("/").pop() === currentFile) {
        groupLink.setAttribute("aria-current", "page");
      }

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "nav-group-toggle";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", `Ouvrir le menu ${group.label}`);

      const dropdown = document.createElement("div");
      dropdown.className = "nav-dropdown";

      const groupEl = document.createElement("div");
      groupEl.className = "nav-dropdown-group";
      const labelEl = document.createElement("span");
      labelEl.className = "nav-dropdown-label";
      labelEl.textContent = group.label;
      groupEl.appendChild(labelEl);

      group.links.forEach((link) => {
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.label;
        if (link.href.split("/").pop() === currentFile) {
          a.setAttribute("aria-current", "page");
          toggle.classList.add("is-current");
        }
        groupEl.appendChild(a);
      });

      dropdown.appendChild(groupEl);
      navGroup.appendChild(groupLink);
      navGroup.appendChild(toggle);
      navGroup.appendChild(dropdown);
      navMenu.appendChild(navGroup);
      navGroups.push({ navGroup, toggle });

      toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = navGroup.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
    });

    document.addEventListener("click", (event) => {
      navGroups.forEach(({ navGroup, toggle }) => {
        if (!navGroup.contains(event.target)) {
          navGroup.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navGroups.forEach(({ navGroup, toggle }) => {
          navGroup.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      }
    });
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.querySelectorAll(".nav-group").forEach((group) => {
          group.classList.remove("is-open");
          const groupToggle = group.querySelector(".nav-group-toggle");
          if (groupToggle) {
            groupToggle.setAttribute("aria-expanded", "false");
          }
        });
      });
    });
  }

  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
    const prevButton = carousel.querySelector("[data-carousel-prev]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    let currentIndex = 0;
    let timerId = null;

    const updateCarousel = (index) => {
      slides.forEach((slide, idx) => {
        slide.classList.toggle("is-active", idx === index);
      });
      dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === index);
      });
      currentIndex = index;
    };

    const showNext = () => {
      const nextIndex = (currentIndex + 1) % slides.length;
      updateCarousel(nextIndex);
    };

    const showPrev = () => {
      const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel(prevIndex);
    };

    const startAuto = () => {
      timerId = window.setInterval(showNext, 2500);
    };

    const stopAuto = () => {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    if (prevButton) {
      prevButton.addEventListener("click", () => {
        stopAuto();
        showPrev();
        startAuto();
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", () => {
        stopAuto();
        showNext();
        startAuto();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", (event) => {
        const target = event.currentTarget;
        const index = Number(target.getAttribute("data-carousel-dot"));
        if (!Number.isNaN(index)) {
          stopAuto();
          updateCarousel(index);
          startAuto();
        }
      });
    });

    startAuto();
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const agendaItems = document.querySelectorAll(".agenda-item");

  if (filterButtons.length && agendaItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter");
        agendaItems.forEach((item) => {
          const category = item.getAttribute("data-category");
          const shouldShow = filter === "all" || category === filter;
          item.style.display = shouldShow ? "block" : "none";
        });
      });
    });
  }

  const form = document.querySelector("form[data-validate]");
  if (form) {
    const successMessage = form.querySelector(".form-success");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;

      form.querySelectorAll("[data-required]").forEach((field) => {
        const fieldName = field.getAttribute("name") || "";
        const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
        const value = field.value.trim();
        let errorMessage = "";

        if (!value) {
          errorMessage = "Champ obligatoire.";
        } else if (field.type === "email") {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            errorMessage = "Email invalide.";
          }
        }

        const newsletterForm = document.querySelector("form[data-newsletter]");
        if (newsletterForm) {
          const message = newsletterForm.querySelector(".form-success");
          newsletterForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const emailField = newsletterForm.querySelector("input[type=\"email\"]");
            const value = emailField ? emailField.value.trim() : "";
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!value || !emailRegex.test(value)) {
              if (message) {
                message.textContent = "Merci de saisir un email valide.";
              }
              return;
            }

            localStorage.setItem("efrei-newsletter", value);
            if (message) {
              message.textContent = "Merci, votre inscription est validee.";
            }
            newsletterForm.reset();
          });
        }

        if (errorEl) {
          errorEl.textContent = errorMessage;
        }

        if (errorMessage) {
          isValid = false;
        }
      });

      if (successMessage) {
        successMessage.textContent = isValid
          ? "Merci, votre message a ete envoye."
          : "";
      }

      if (isValid) {
        form.reset();
      }
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    reveals.forEach((item) => observer.observe(item));
  }

  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.type = "button";
  backToTop.textContent = "Haut";
  document.body.appendChild(backToTop);

  const toggleBackToTop = () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("is-visible");
    } else {
      backToTop.classList.remove("is-visible");
    }
  };

  window.addEventListener("scroll", toggleBackToTop);
  toggleBackToTop();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
