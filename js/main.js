/* =========================================================
   Enes Öztürk — Portfolyo · Etkileşimler
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");
  const savedTheme = localStorage.getItem("theme");
  const systemLight = window.matchMedia("(prefers-color-scheme: light)").matches;

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"
      );
    }
  }

  setTheme(savedTheme || (systemLight ? "light" : "dark"));

  themeBtn?.addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- Mobil menü ---------- */
  const menuBtn = $("#menu-toggle");
  const nav = $("#nav");

  function closeMenu() {
    nav?.classList.remove("is-open");
    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-label", "Menüyü aç");
  }

  menuBtn?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  });

  $$("#nav a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- Header gölgesi ---------- */
  const header = $("#site-header");
  const onScrollHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Yazı makinesi ---------- */
  const roles = [
    "Maker & RC Uçak Tutkunu",
    "Deneyap Mezunu",
    "3D Baskı & Elektronik",
    "Aerodinamik Meraklısı",
  ];
  const typeEl = $("#typewriter");

  if (typeEl) {
    if (reduceMotion) {
      typeEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const tick = () => {
        const current = roles[roleIndex];
        charIndex += deleting ? -1 : 1;
        typeEl.textContent = current.slice(0, charIndex);

        let delay = deleting ? 45 : 85;
        if (!deleting && charIndex === current.length) {
          delay = 1600;
          deleting = true;
        } else if (deleting && charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 420;
        }
        setTimeout(tick, delay);
      };
      tick();
    }
  }

  /* ---------- Kaydırınca görünme ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Sayaçlar ---------- */
  function animateCount(el) {
    const target = Number(el.dataset.count || 0);
    if (reduceMotion) {
      el.textContent = target;
      return;
    }
    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const counters = $$(".stat__num");
  if ("IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((c) => countObserver.observe(c));
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- Yetenek çubukları ---------- */
  const skills = $$(".skill");
  if ("IntersectionObserver" in window) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const bar = $(".skill__bar span", entry.target);
          const level = Number(entry.target.dataset.level || 0);
          if (bar) bar.style.width = level + "%";
          skillObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    skills.forEach((s) => skillObserver.observe(s));
  } else {
    skills.forEach((s) => {
      const bar = $(".skill__bar span", s);
      if (bar) bar.style.width = Number(s.dataset.level || 0) + "%";
    });
  }

  /* ---------- Menüde aktif bağlantı ---------- */
  const sections = $$("main section[id]");
  const navLinks = $$("#nav a[href^='#']");
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === "#" + id;
            link.classList.toggle("is-active", isMatch);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Toast ---------- */
  const toast = $("#toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3800);
  }

  /* ---------- Form ---------- */
  const form = $("#contact-form");
  const formError = $("#form-error");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (formError) formError.textContent = "";

    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2) {
      if (formError) formError.textContent = "Lütfen adını yaz.";
      $("#name").focus();
      return;
    }
    if (!emailOk) {
      if (formError) formError.textContent = "Geçerli bir e-posta adresi gir.";
      $("#email").focus();
      return;
    }
    if (message.length < 10) {
      if (formError) formError.textContent = "Mesajın biraz daha uzun olsun (en az 10 karakter).";
      $("#message").focus();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtn = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Gönderiliyor…";
    }

    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => body.append(key, value));

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);

      try {
        await fetch(form.action, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: body.toString(),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timer);
      }

      form.reset();
      showToast("Teşekkürler! Mesajın bana ulaştı. 🎉");
    } catch (err) {
      if (formError) {
        formError.textContent =
          "Mesaj gönderilemedi. Lütfen tekrar dene ya da doğrudan ohzachy@gmail.com adresine yaz.";
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtn;
      }
    }
  });

  /* ---------- Yıl ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- E-posta tıklaması ---------- */
  $$("a[href^='mailto:']").forEach((link) => {
    link.addEventListener("click", () => {
      showToast("E-posta uygulaman açılıyor…");
    });
  });
})();
