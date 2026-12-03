/* =========================================================
   YUSUF OKAN — PORTFOLIO
   assets/js/main.js
   ========================================================= */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO || { projects: [], experience: [], education: [], certificates: [], testimonials: [] };
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const icon = (id, cls = "") =>
    `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${id}"></use></svg>`;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  /* -------------------------------------------------------
     Tema (gelap / terang)
     ------------------------------------------------------- */
  const THEME_KEY = "yo-theme";
  const themeToggle = $("#theme-toggle");
  const metaTheme = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#f7f9fc" : "#060a14");
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", theme === "light" ? "Aktifkan tema gelap" : "Aktifkan tema terang");
      themeToggle.setAttribute("title", theme === "light" ? "Aktifkan tema gelap" : "Aktifkan tema terang");
    }
  }

  (function initTheme() {
    let stored = null;
    try { stored = localStorage.getItem(THEME_KEY); } catch (e) { /* storage diblokir */ }
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    applyTheme(stored === "light" || stored === "dark" ? stored : prefersLight ? "light" : "dark");
  })();

  themeToggle?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* abaikan */ }
  });

  /* -------------------------------------------------------
     Header, progress, back-to-top
     ------------------------------------------------------- */
  const header = $("#site-header");
  const progressBar = $("#scroll-progress-bar");
  const backToTop = $("#back-to-top");

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 12);
    backToTop?.classList.toggle("visible", y > 600);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* -------------------------------------------------------
     Navigasi mobile
     ------------------------------------------------------- */
  const navToggle = $("#nav-toggle");
  const mainNav = $("#main-nav");

  function setNav(open) {
    if (!mainNav || !navToggle) return;
    mainNav.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  }

  navToggle?.addEventListener("click", () => {
    setNav(!mainNav.classList.contains("open"));
  });

  $$(".nav-link", mainNav || document).forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setNav(false);
  });

  /* -------------------------------------------------------
     Sorotan menu sesuai bagian yang terlihat
     ------------------------------------------------------- */
  (function activeNav() {
    const sections = $$("section[id]");
    const links = $$(".nav-link");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          links.forEach((link) => {
            const active = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  })();

  /* -------------------------------------------------------
     Reveal on scroll
     Dipanggil setelah konten dinamis dirender agar ikut teramati.
     ------------------------------------------------------- */
  function initReveal() {
    const items = $$(".reveal:not(.in-view)");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
      observer.observe(el);
    });
  }

  /* -------------------------------------------------------
     Efek mengetik (hero role)
     ------------------------------------------------------- */
  (function typing() {
    const el = $("#typed-role");
    if (!el) return;
    const roles = [
      "Full-Stack Web Developer",
      "UI/UX Designer",
      "Front-End Engineer",
      "Problem Solver"
    ];

    if (reduceMotion) { el.textContent = roles[0]; return; }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const role = roles[roleIndex];
      el.textContent = role.slice(0, charIndex);

      let delay = deleting ? 40 : 75;
      if (!deleting && charIndex === role.length) {
        deleting = true;
        delay = 1900;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 320;
      } else {
        charIndex += deleting ? -1 : 1;
      }
      window.setTimeout(tick, delay);
    }
    window.setTimeout(tick, 500);
  })();

  /* -------------------------------------------------------
     Counter statistik
     ------------------------------------------------------- */
  (function stats() {
    const numbers = $$(".stat-number");
    if (!numbers.length) return;

    function animate(el) {
      const target = Number(el.dataset.count || 0);
      const suffix = el.dataset.suffix || "";
      if (reduceMotion) { el.textContent = target + suffix; return; }

      const duration = 1600;
      const start = performance.now();

      function frame(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if (!("IntersectionObserver" in window)) { numbers.forEach(animate); return; }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    numbers.forEach((n) => observer.observe(n));
  })();

  /* -------------------------------------------------------
     Progress bar keahlian
     ------------------------------------------------------- */
  (function skillBars() {
    const lists = $$(".skill-list");
    if (!lists.length) return;

    function fill(list) {
      $$("li", list).forEach((li, i) => {
        const bar = $(".skill-bar i", li);
        if (!bar) return;
        const level = Number(li.dataset.level || 0);
        window.setTimeout(() => { bar.style.width = `${level}%`; }, reduceMotion ? 0 : 120 * i);
      });
    }

    if (!("IntersectionObserver" in window)) { lists.forEach(fill); return; }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          fill(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );
    lists.forEach((list) => observer.observe(list));
  })();

  /* -------------------------------------------------------
     Proyek: render + filter
     ------------------------------------------------------- */
  const projectsGrid = $("#projects-grid");

  function projectCard(p) {
    return `
      <article class="project-card reveal" data-category="${escapeHtml(p.category)}">
        <div class="project-media">
          <img src="${escapeHtml(p.image)}" alt="Pratinjau proyek ${escapeHtml(p.title)}" loading="lazy" width="1392" height="752" />
          <span class="project-badge">${escapeHtml(p.categoryLabel)}</span>
          <span class="project-year">${escapeHtml(p.year)}</span>
          <button class="project-overlay-btn" type="button" data-project="${escapeHtml(p.id)}" aria-label="Lihat detail ${escapeHtml(p.title)}">
            Lihat Detail ${icon("arrow-right")}
          </button>
        </div>
        <div class="project-body">
          <h3 class="project-title">
            <a href="#" data-project="${escapeHtml(p.id)}">${escapeHtml(p.title)}</a>
          </h3>
          <p class="project-desc">${escapeHtml(p.description)}</p>
          <div class="project-tags">
            ${p.tech.slice(0, 4).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-foot">
            <span class="metric">${escapeHtml(p.metric || "")}</span>
            <a href="#" class="project-detail-link" data-project="${escapeHtml(p.id)}">
              Studi kasus ${icon("arrow-right")}
            </a>
          </div>
        </div>
      </article>`;
  }

  if (projectsGrid) {
    projectsGrid.innerHTML = DATA.projects.map(projectCard).join("");
  }

  function initFilters() {
    const buttons = $$(".filter-btn");
    const cards = $$(".project-card", projectsGrid || document);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });

        const filter = btn.dataset.filter;
        let visible = 0;
        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("hidden", !match);
          if (match) visible++;
        });

        let empty = $(".projects-empty", projectsGrid);
        if (!visible) {
          if (!empty) {
            empty = document.createElement("p");
            empty.className = "projects-empty";
            empty.textContent = "Belum ada proyek pada kategori ini.";
            projectsGrid.appendChild(empty);
          }
        } else if (empty) {
          empty.remove();
        }
      });
    });
  }
  initFilters();

  /* -------------------------------------------------------
     Timeline & sertifikat
     ------------------------------------------------------- */
  function timelineItem(item, isEdu) {
    return `
      <article class="timeline-item">
        <span class="timeline-period">${escapeHtml(item.period)}</span>
        <h4 class="timeline-role">${escapeHtml(item.title)}</h4>
        <p class="timeline-company"><span class="at">•</span>${escapeHtml(item.company)} — ${escapeHtml(item.location)}</p>
        <p class="timeline-desc">${escapeHtml(item.description)}</p>
        <div class="timeline-tags">${item.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}</div>
      </article>`;
  }

  const expEl = $("#experience-timeline");
  const eduEl = $("#education-timeline");
  if (expEl) expEl.innerHTML = DATA.experience.map((e) => timelineItem(e, false)).join("");
  if (eduEl) eduEl.innerHTML = DATA.education.map((e) => timelineItem(e, true)).join("");

  const certsGrid = $("#certs-grid");
  const certIconMap = {
    palette: "palette", code: "code", server: "server", database: "database"
  };

  if (certsGrid) {
    certsGrid.innerHTML = DATA.certificates
      .map(
        (c, i) => `
        <button class="cert-card reveal" type="button" data-cert="${i}" aria-label="Lihat detail sertifikat ${escapeHtml(c.title)}">
          <span class="cert-icon">${icon(certIconMap[c.icon] || "star")}</span>
          <span class="cert-content">
            <span class="cert-top">
              <span class="cert-title">${escapeHtml(c.title)}</span>
              <span class="cert-year">${escapeHtml(c.year)}</span>
            </span>
            <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
            <span class="cert-desc">${escapeHtml(c.description)}</span>
          </span>
          <span class="cert-open">${icon("external")}</span>
        </button>`
      )
      .join("");
  }

  /* -------------------------------------------------------
     Testimoni slider
     ------------------------------------------------------- */
  (function testimonials() {
    const track = $("#testimonial-track");
    const dotsWrap = $("#slider-dots");
    const prevBtn = $("#prev-testimonial");
    const nextBtn = $("#next-testimonial");
    if (!track || !DATA.testimonials.length) return;

    track.innerHTML = DATA.testimonials
      .map(
        (t) => `
        <figure class="testimonial-card">
          <span class="quote-icon">${icon("quote")}</span>
          <div class="stars" aria-label="${t.rating} dari 5 bintang">
            ${Array.from({ length: 5 }, (_, i) => icon("star", i < t.rating ? "" : "dim")).join("")}
          </div>
          <blockquote class="testimonial-quote">“${escapeHtml(t.quote)}”</blockquote>
          <figcaption class="testimonial-author">
            <span class="avatar" aria-hidden="true">${escapeHtml(t.initials)}</span>
            <span class="author-info">
              <strong>${escapeHtml(t.name)}</strong>
              <small>${escapeHtml(t.role)} · ${escapeHtml(t.company)}</small>
            </span>
          </figcaption>
        </figure>`
      )
      .join("");

    if (dotsWrap) {
      dotsWrap.innerHTML = DATA.testimonials
        .map((t, i) => `<button class="slider-dot${i === 0 ? " active" : ""}" type="button" data-slide="${i}" aria-label="Testimoni ${i + 1}: ${escapeHtml(t.name)}"></button>`)
        .join("");
    }

    const dots = $$(".slider-dot", dotsWrap || track);
    const total = DATA.testimonials.length;
    let index = 0;
    let timer = null;

    function go(next) {
      index = (next + total) % total;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle("active", i === index));
    }

    function start() {
      if (reduceMotion) return;
      stop();
      timer = window.setInterval(() => go(index + 1), 6500);
    }
    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
    }

    prevBtn?.addEventListener("click", () => { go(index - 1); start(); });
    nextBtn?.addEventListener("click", () => { go(index + 1); start(); });
    dots.forEach((dot) => dot.addEventListener("click", () => { go(Number(dot.dataset.slide)); start(); }));

    const slider = $(".testimonial-slider");
    slider?.addEventListener("mouseenter", stop);
    slider?.addEventListener("mouseleave", start);
    slider?.addEventListener("focusin", stop);
    slider?.addEventListener("focusout", start);

    // Geser dengan sentuhan
    let touchStartX = null;
    slider?.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; stop(); }, { passive: true });
    slider?.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 50) go(diff < 0 ? index + 1 : index - 1);
      touchStartX = null;
      start();
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop(); else start();
    });

    go(0);
    start();
  })();

  /* -------------------------------------------------------
     Modal
     ------------------------------------------------------- */
  const modal = $("#modal");
  const modalBody = $("#modal-body");
  let lastFocused = null;

  function openModal(html) {
    if (!modal || !modalBody) return;
    lastFocused = document.activeElement;
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      modal.classList.add("open");
      $(".modal-close", modal)?.focus();
      const panel = $(".modal-panel", modal);
      if (panel) panel.scrollTop = 0;
    });
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  modal?.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (modal && !modal.hidden) closeModal();
    else if (document.body.classList.contains("nav-open")) setNav(false);
  });

  function openProject(id) {
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;
    const hasDemo = p.demo && p.demo !== "#";
    const hasRepo = p.repo && p.repo !== "#";

    openModal(`
      <div class="modal-media">
        <img src="${escapeHtml(p.image)}" alt="Pratinjau ${escapeHtml(p.title)}" width="1392" height="752" />
      </div>
      <div class="modal-content">
        <div class="modal-kicker">
          <span>${escapeHtml(p.categoryLabel)}</span><span class="sep"></span>
          <span>${escapeHtml(p.year)}</span><span class="sep"></span>
          <span>${escapeHtml(p.metric || "")}</span>
        </div>
        <h3 id="modal-title">${escapeHtml(p.title)}</h3>
        <p class="modal-desc">${escapeHtml(p.longDescription)}</p>

        <div class="modal-meta">
          <div><small>Peran</small><strong>${escapeHtml(p.role)}</strong></div>
          <div><small>Klien</small><strong>${escapeHtml(p.client)}</strong></div>
          <div><small>Tahun</small><strong>${escapeHtml(p.year)}</strong></div>
        </div>

        <h4 class="modal-subtitle">Fitur utama</h4>
        <ul class="feature-list">
          ${p.features.map((f) => `<li>${icon("check")}<span>${escapeHtml(f)}</span></li>`).join("")}
        </ul>

        <div class="modal-tags">
          ${p.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>

        <div class="modal-actions">
          <a href="${hasDemo ? escapeHtml(p.demo) : "#"}" class="btn btn-primary" ${hasDemo ? 'target="_blank" rel="noopener"' : 'aria-disabled="true" tabindex="-1"'}>
            ${icon("external")} Lihat Demo
          </a>
          <a href="${hasRepo ? escapeHtml(p.repo) : "#"}" class="btn btn-ghost" ${hasRepo ? 'target="_blank" rel="noopener"' : 'aria-disabled="true" tabindex="-1"'}>
            ${icon("github")} Kode Sumber
          </a>
        </div>
      </div>
    `);
  }

  function openCert(index) {
    const c = DATA.certificates[index];
    if (!c) return;
    openModal(`
      <div class="cert-modal-body">
        <span class="cert-modal-seal">${icon(certIconMap[c.icon] || "star")}</span>
        <h3 id="modal-title">${escapeHtml(c.title)}</h3>
        <p class="cert-modal-issuer">${escapeHtml(c.issuer)} · ${escapeHtml(c.year)}</p>
        <p class="cert-modal-desc">${escapeHtml(c.description)}</p>
        <span class="cert-credential">
          <small>ID Kredensial</small>
          <strong>${escapeHtml(c.credential)}</strong>
        </span>
        <div class="modal-actions">
          <a href="#" class="btn btn-primary" aria-disabled="true" tabindex="-1">${icon("external")} Verifikasi Kredensial</a>
        </div>
        <p class="cert-modal-note">Sertifikat asli tersedia atas permintaan melalui email.</p>
      </div>
    `);
  }

  document.addEventListener("click", (e) => {
    const projectTrigger = e.target.closest("[data-project]");
    if (projectTrigger) {
      e.preventDefault();
      openProject(projectTrigger.dataset.project);
      return;
    }
    const certTrigger = e.target.closest("[data-cert]");
    if (certTrigger) {
      openCert(Number(certTrigger.dataset.cert));
    }
  });

  /* -------------------------------------------------------
     Toast
     ------------------------------------------------------- */
  const toastStack = $("#toast-stack");

  function toast(type, title, message, timeout = 5500) {
    if (!toastStack) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.innerHTML = `
      <span class="toast-icon">${icon(type === "error" ? "close" : "check")}</span>
      <span><strong>${escapeHtml(title)}</strong><p>${escapeHtml(message)}</p></span>`;
    toastStack.appendChild(el);
    window.setTimeout(() => {
      el.classList.add("leaving");
      window.setTimeout(() => el.remove(), 260);
    }, timeout);
  }

  /* -------------------------------------------------------
     Form kontak
     ------------------------------------------------------- */
  (function contactForm() {
    const form = $("#contact-form");
    if (!form) return;

    const submitBtn = $("#submit-btn");
    const messageInput = $("#message");
    const charCount = $("#char-count");

    const rules = {
      name: {
        test: (v) => v.trim().length >= 2,
        message: "Nama minimal 2 karakter."
      },
      email: {
        test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
        message: "Masukkan alamat email yang valid."
      },
      subject: {
        test: (v) => v.trim().length >= 3,
        message: "Subjek minimal 3 karakter."
      },
      message: {
        test: (v) => v.trim().length >= 10 && v.trim().length <= 1000,
        message: "Pesan harus 10–1000 karakter."
      }
    };

    function fieldWrap(input) { return input.closest(".form-field"); }

    function setError(input, message) {
      const wrap = fieldWrap(input);
      const errorEl = wrap?.querySelector(".field-error");
      wrap?.classList.toggle("invalid", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message || "";
    }

    function validateField(input) {
      const rule = rules[input.name];
      if (!rule) return true;
      const valid = rule.test(input.value);
      setError(input, valid ? "" : rule.message);
      return valid;
    }

    Object.keys(rules).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        if (fieldWrap(input)?.classList.contains("invalid")) validateField(input);
      });
    });

    messageInput?.addEventListener("input", () => {
      if (charCount) {
        charCount.textContent = String(messageInput.value.length);
        charCount.style.color = messageInput.value.length > 1000 ? "#f87171" : "";
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fields = Object.keys(rules).map((name) => form.elements[name]).filter(Boolean);
      fields.forEach(validateField);
      const firstInvalid = fields.find((input) => !rules[input.name].test(input.value));

      if (firstInvalid) {
        firstInvalid.focus();
        toast("error", "Periksa kembali", "Beberapa kolom belum diisi dengan benar.");
        return;
      }

      if (location.protocol === "file:") {
        toast("error", "Server belum aktif", "Jalankan lewat XAMPP/Laragon agar form bisa mengirim pesan.");
        return;
      }

      submitBtn?.classList.add("loading");
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { "X-Requested-With": "XMLHttpRequest" }
        });

        let result = null;
        try { result = await response.json(); } catch (err) { /* respons bukan JSON */ }

        if (!response.ok || !result || !result.ok) {
          const msg = (result && result.message) || "Pesan gagal dikirim. Coba lagi, atau email langsung ke halo@yusufokan.dev.";
          throw new Error(msg);
        }

        form.reset();
        if (charCount) charCount.textContent = "0";
        $$(".form-field", form).forEach((f) => f.classList.remove("invalid"));
        $$(".field-error", form).forEach((el) => (el.textContent = ""));
        toast("success", "Pesan terkirim!", "Terima kasih sudah menghubungi. Saya akan membalas dalam 1×24 jam.");
      } catch (error) {
        toast("error", "Gagal mengirim", error.message || "Terjadi kesalahan jaringan. Silakan coba lagi.");
      } finally {
        submitBtn?.classList.remove("loading");
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  })();

  /* -------------------------------------------------------
     Unduh CV (cetak / simpan sebagai PDF)
     ------------------------------------------------------- */
  $("#download-cv")?.addEventListener("click", () => {
    toast("success", "Menyiapkan CV", "Gunakan “Simpan sebagai PDF” pada dialog cetak.");
    window.setTimeout(() => window.print(), 600);
  });

  /* -------------------------------------------------------
     Aktifkan animasi untuk seluruh konten (termasuk hasil render JS)
     ------------------------------------------------------- */
  initReveal();

  /* -------------------------------------------------------
     Tahun berjalan
     ------------------------------------------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
