document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  const applyThemeLabel = (button) => {
    if (!button) return;
    const isDark = body.classList.contains("dark-theme");
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему");
    button.textContent = isDark ? "☀" : "☾";
  };

  const themeButton = document.querySelector("[data-theme-toggle]");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-theme");
  }
  applyThemeLabel(themeButton);

  themeButton?.addEventListener("click", () => {
    body.classList.add("theme-transition");
    body.classList.toggle("dark-theme");
    localStorage.setItem("portfolio-theme", body.classList.contains("dark-theme") ? "dark" : "light");
    applyThemeLabel(themeButton);
    setTimeout(() => body.classList.remove("theme-transition"), 300);
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("is-current");
    }
  });

  const filters = document.querySelectorAll("[data-filter]");
  const projects = document.querySelectorAll("[data-category]");
  filters.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const filter = button.dataset.filter;
      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      projects.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  const modal = document.querySelector("[data-modal]");
  if (modal) {
    const title = modal.querySelector("[data-modal-title]");
    const text = modal.querySelector("[data-modal-text]");
    const tags = modal.querySelector("[data-modal-tags]");
    const category = modal.querySelector("[data-modal-category]");
    const closeModal = () => {
      modal.classList.remove("is-open");
      body.style.overflow = "";
    };
    const openModal = (button) => {
      title.textContent = button.dataset.title || "Проєкт";
      text.textContent = button.dataset.description || "Опис проєкту.";
      category.textContent = button.dataset.categoryLabel || "Навчальний проєкт";
      const tagList = (button.dataset.tags || "HTML,CSS,JavaScript").split(",").map((item) => item.trim()).filter(Boolean);
      tags.innerHTML = tagList.map((item) => `<span>${item}</span>`).join("");
      modal.classList.add("is-open");
      body.style.overflow = "hidden";
    };

    document.querySelectorAll("[data-open-modal]").forEach((button) => {
      button.addEventListener("click", () => openModal(button));
    });

    modal.querySelector("[data-close-modal]")?.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  const form = document.querySelector(".contact-form");
  if (form) {
    const status = form.querySelector(".form-message");
    const fields = {
      name: form.querySelector("#name"),
      email: form.querySelector("#email"),
      subject: form.querySelector("#subject"),
      message: form.querySelector("#message")
    };

    const setError = (field, hasError) => field?.classList.toggle("input-error", hasError);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;
      const values = {
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        subject: fields.subject.value.trim(),
        message: fields.message.value.trim()
      };

      setError(fields.name, values.name.length < 2);
      setError(fields.email, !emailPattern.test(values.email));
      setError(fields.subject, values.subject.length < 3);
      setError(fields.message, values.message.length < 10);

      if (values.name.length < 2 || !emailPattern.test(values.email) || values.subject.length < 3 || values.message.length < 10) {
        isValid = false;
      }

      status.className = "form-message " + (isValid ? "success" : "error");
      status.textContent = isValid
        ? "Дякую! Форма успішно перевірена. Повідомлення готове до надсилання."
        : "Перевірте поля форми: ім’я, email, тема та повідомлення мають бути заповнені коректно.";

      if (isValid) {
        form.reset();
        Object.values(fields).forEach((field) => setError(field, false));
      }
    });
  }

  const toTop = document.querySelector("[data-to-top]");
  const toggleToTop = () => {
    if (!toTop) return;
    toTop.classList.toggle("is-visible", window.scrollY > 320);
  };
  window.addEventListener("scroll", toggleToTop);
  toggleToTop();
  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
