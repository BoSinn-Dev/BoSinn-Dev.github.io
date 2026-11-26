/* =========================================================
   APvPClub В· Windows SS Guide вЂ” interactions
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------------------------------------------------
     Scroll progress
     --------------------------------------------------------- */
  const bar = $("#progress");
  let ticking = false;

  function onScrollFrame() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = p.toFixed(2) + "%";

    const top = $("#totop");
    if (top) top.classList.toggle("show", window.scrollY > 700);

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  const revealables = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const rio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            rio.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    revealables.forEach((el) => rio.observe(el));

    // staggered delays inside groups
    $$("[data-stagger]").forEach((group) => {
      $$(":scope > .reveal", group).forEach((el, i) => {
        el.style.setProperty("--d", Math.min(i * 55, 330) + "ms");
      });
    });
  } else {
    revealables.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------------------------------------------------
     Section reveals + active nav
     --------------------------------------------------------- */
  const sections = $$(".section");
  const navLinks = $$(".nav__link");
  const partBtns = $$(".parts__btn");
  const navGroups = $$(".nav__group");

  function setActivePart(part) {
    navGroups.forEach((g) => g.classList.toggle("is-active", g.dataset.part === part));
    partBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.part === part));
  }

  if ("IntersectionObserver" in window && sections.length) {
    const sio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.closest(".section").classList.add("is-in");
            const id = e.target.id;
            if (id) {
              navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.target === id));
              const part = e.target.dataset.part;
              if (part) setActivePart(part);
            }
          }
        });
      },
      { rootMargin: "-88px 0px -62% 0px", threshold: 0 }
    );
    sections.forEach((s) => sio.observe(s));
  }

  partBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const el = document.querySelector(`[data-part-anchor="${btn.dataset.part}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActivePart(btn.dataset.part);
      closeMenu();
    })
  );

  /* ---------------------------------------------------------
     Mobile menu
     --------------------------------------------------------- */
  const sidebar = $("#sidebar");
  const menuBtn = $("#menuBtn");

  function closeMenu() {
    if (sidebar) sidebar.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = sidebar.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.addEventListener("click", (e) => {
    if (!sidebar || !sidebar.classList.contains("open")) return;
    if (sidebar.contains(e.target) || (menuBtn && menuBtn.contains(e.target))) return;
    closeMenu();
  });

  navLinks.forEach((l) => l.addEventListener("click", closeMenu));

  /* ---------------------------------------------------------
     Smooth anchor scroll with offset
     --------------------------------------------------------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({ top: y, behavior: "smooth" });
    history.replaceState(null, "", "#" + id);
  });

  /* ---------------------------------------------------------
     Lightbox
     --------------------------------------------------------- */
  const shots = $$("figure.shot .frame").map((btn, i) => {
    const img = btn.querySelector("img");
    const cap = btn.parentElement.querySelector("figcaption");
    return {
      src: img.getAttribute("data-full") || img.src,
      alt: img.alt || "",
      caption: cap ? cap.textContent.replace(/^\s*Р¤РѕС‚Рѕ\s*\d+\s*В·\s*/, "").trim() : "",
      el: btn,
    };
  });

  const lb = $("#lightbox");
  let lbIndex = 0;

  function openLightbox(i) {
    if (!lb || !shots.length) return;
    lbIndex = (i + shots.length) % shots.length;
    renderLightbox();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lb.classList.add("show"));
  }

  function renderLightbox() {
    const s = shots[lbIndex];
    const img = $("#lbImg");
    img.classList.remove("zoomed");
    img.src = s.src;
    img.alt = s.alt;
    $("#lbCaption").textContent = s.caption || s.alt || "";
    $("#lbIndex").textContent = String(lbIndex + 1).padStart(2, "0") + " / " + String(shots.length).padStart(2, "0");
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("show");
    document.body.style.overflow = "";
    setTimeout(() => lb.classList.remove("open"), 260);
  }

  function step(dir) {
    if (!lb || !lb.classList.contains("open")) return;
    lbIndex = (lbIndex + dir + shots.length) % shots.length;
    const img = $("#lbImg");
    img.style.opacity = "0";
    setTimeout(() => {
      renderLightbox();
      img.style.opacity = "1";
    }, 130);
  }

  shots.forEach((s, i) =>
    s.el.addEventListener("click", (e) => {
      e.preventDefault();
      openLightbox(i);
    })
  );

  if (lb) {
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", (e) => {
      e.stopPropagation();
      step(-1);
    });
    $("#lbNext").addEventListener("click", (e) => {
      e.stopPropagation();
      step(1);
    });
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    $("#lbImg").addEventListener("click", (e) => {
      e.stopPropagation();
      e.target.classList.toggle("zoomed");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lb || !lb.classList.contains("open")) {
      if (e.key === "/" && document.activeElement.tagName !== "INPUT") {
        const search = $("#cheatSearch");
        if (search) {
          e.preventDefault();
          search.focus();
        }
      }
      return;
    }
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------------------------------------------------------
     Copy buttons for code blocks
     --------------------------------------------------------- */
  $$("pre.code").forEach((pre) => {
    const btn = document.createElement("button");
    btn.className = "copy";
    btn.type = "button";
    btn.textContent = "copy";
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const text = pre.querySelector("code") ? pre.querySelector("code").innerText : pre.innerText;
      try {
        await navigator.clipboard.writeText(text.trim());
      } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = text.trim();
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      btn.textContent = "copied";
      btn.classList.add("done");
      setTimeout(() => {
        btn.textContent = "copy";
        btn.classList.remove("done");
      }, 1600);
    });
    pre.appendChild(btn);
  });

  /* ---------------------------------------------------------
     Cheat dictionary: search + type filters
     --------------------------------------------------------- */
  const dict = $("#cheatDict");
  if (dict) {
    const rows = $$(".entry", dict);
    const search = $("#cheatSearch");
    const counter = $("#cheatCount");
    const empty = $("#cheatEmpty");
    let activeType = "all";

    const norm = (s) => s.toLowerCase().replace(/С‘/g, "Рµ").replace(/\s+/g, " ").trim();

    function apply() {
      const q = norm(search.value);
      let visible = 0;
      rows.forEach((row) => {
        const name = norm(row.dataset.name || "");
        const type = row.dataset.type || "";
        const okQ = !q || name.includes(q);
        const okT = activeType === "all" || type === activeType;
        const show = okQ && okT;
        row.style.display = show ? "" : "none";
        if (show) visible++;
        const nm = row.querySelector(".entry__name");
        if (nm) {
          const raw = row.dataset.name || "";
          if (q && okQ) {
            const idx = norm(raw).indexOf(q);
            if (idx >= 0) {
              nm.innerHTML = esc(raw.slice(0, idx)) + "<mark>" + esc(raw.slice(idx, idx + q.length)) + "</mark>" + esc(raw.slice(idx + q.length));
            } else nm.textContent = raw;
          } else nm.textContent = raw;
        }
      });
      counter.textContent = visible + " / " + rows.length;
      empty.classList.toggle("show", visible === 0);
    }

    if (search) search.addEventListener("input", apply);

    $$(".fbtn", dict).forEach((btn) =>
      btn.addEventListener("click", () => {
        activeType = btn.dataset.type;
        $$(".fbtn", dict).forEach((b) => b.classList.toggle("is-active", b === btn));
        apply();
      })
    );

    apply();
  }

  /* ---------------------------------------------------------
     To top
     --------------------------------------------------------- */
  const totop = $("#totop");
  if (totop)
    totop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------------------------------------------------------
     Subtle hero parallax
     --------------------------------------------------------- */
  const heroInner = $(".hero__inner");
  if (heroInner && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        if (y < window.innerHeight) heroInner.style.transform = `translateY(${y * 0.08}px)`;
      },
      { passive: true }
    );
  }

  onScrollFrame();
})();


/* dev helper: ?y=NNNN scrolls to a position (used for screenshots) */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has("y")) return;
  const y = parseInt(q.get("y"), 10) || 0;
  const go = () => {
    document.documentElement.style.scrollBehavior = "auto";
    document.documentElement.scrollTop = y;
    document.body.scrollTop = y;
    window.scrollTo(0, y);
  };
  window.addEventListener("load", () => { go(); setTimeout(go, 120); setTimeout(go, 400); });
})();
