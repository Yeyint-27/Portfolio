/* Page rendering. You should not need to edit this file — edit js/content.js instead. */

(function () {
  "use strict";

  // ---------- helpers ----------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : v);
      }
    }
    (children || []).forEach((c) => {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  const $ = (id) => document.getElementById(id);
  const has = (x) => Array.isArray(x) ? x.length > 0 : !!x;

  // Image that shows a labelled placeholder until you add the real file
  function img(src, alt, cls) {
    const box = el("div", { class: "media " + (cls || "") });
    const placeholder = () => {
      box.innerHTML = "";
      box.classList.add("placeholder");
      box.appendChild(el("span", { text: "Add image: " + (src || alt || "") }));
    };
    if (!src) { placeholder(); return box; }
    const base = src.replace(/\.(webp|jpe?g|png)$/i, "");
    const tries = /\.(webp|jpe?g|png)$/i.test(src) ? [src].concat([".jpg", ".jpeg", ".png", ".webp"].map((x) => base + x).filter((x) => x !== src)) : [src];
    const i = el("img", { src: tries.shift(), alt: alt || "", loading: "lazy" });
    i.addEventListener("error", () => { if (tries.length) i.src = tries.shift(); else placeholder(); });
    box.appendChild(i);
    return box;
  }

  function section(title, body, id) {
    return el("section", { class: "block", id: id }, [el("h2", { text: title }), ...body]);
  }

  function activeProjects() {
    const key = new URLSearchParams(location.search).get("for") || "default";
    const order = (SITE.profiles && (SITE.profiles[key] || SITE.profiles.default)) || PROJECTS.map((p) => p.id);
    return order.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  }

  function statusBadge(status) {
    const dev = /develop/i.test(status || "");
    return el("span", { class: "badge " + (dev ? "warn" : "ok"), text: status || "" });
  }

  // ---------- shared header/footer ----------
  // Document viewer: resume and certificates open on the page with Download + new-tab options
  let openDoc = (title, path) => window.open(path, "_blank");
  function resumeViewer() {
    const dlg = $("resume-dialog");
    if (!dlg) return;
    const view = $("resume-view");
    openDoc = function (title, path) {
      if (!dlg.showModal) { window.open(path, "_blank"); return; }
      $("doc-title").textContent = title;
      $("resume-download").href = path;
      $("resume-open").href = path;
      view.className = "resume-view";
      view.innerHTML = "";
      fetch(path, { method: "HEAD" }).then((r) => {
        if (!r.ok) throw 0;
        view.appendChild(el("object", { data: path + "#view=FitH", type: "application/pdf" }, [
          el("p", { class: "muted small", style: "padding:20px" }, ["Your browser can't preview PDFs here. Use Download or Open in new tab."]),
        ]));
      }).catch(() => {
        view.classList.add("placeholder");
        view.textContent = "Add the PDF at: " + path;
      });
      dlg.showModal();
    };
    const nav = $("nav-resume");
    if (nav && SITE.resume) nav.addEventListener("click", (e) => { e.preventDefault(); openDoc("Resume", SITE.resume); });
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-doc]");
      if (a) { e.preventDefault(); openDoc(a.dataset.title || "Document", a.dataset.doc); }
    });
    $("resume-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  // Nav highlight: appears only while the cursor is on a link, and slides between links
  function navPill() {
    const nav = document.querySelector(".nav nav");
    if (!nav || !matchMedia("(hover: hover)").matches) return;
    const pill = el("span", { class: "nav-pill", "aria-hidden": "true" });
    nav.prepend(pill);
    let current = null;
    function place(a, instant) {
      if (instant) pill.style.transition = "opacity .2s ease";
      pill.style.width = a.offsetWidth + "px";
      pill.style.height = a.offsetHeight + "px";
      pill.style.transform = "translate(" + a.offsetLeft + "px," + a.offsetTop + "px)";
      if (instant) { pill.offsetWidth; pill.style.transition = ""; }
    }
    function show(a) {
      const wasHidden = !pill.classList.contains("show");
      if (current) current.classList.remove("on-pill");
      current = a;
      a.classList.add("on-pill");
      place(a, wasHidden);
      pill.classList.add("show");
    }
    function hide() {
      pill.classList.remove("show");
      if (current) current.classList.remove("on-pill");
      current = null;
    }
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("mouseenter", () => show(a));
      a.addEventListener("focus", () => show(a));
      a.addEventListener("blur", hide);
    });
    nav.addEventListener("mouseleave", hide);
    addEventListener("resize", () => current && place(current, true));
  }

  function common() {
    $("brand").textContent = SITE.name;
    const setLink = (id, href) => { const a = $(id); if (!a) return; if (href && !href.includes("[")) a.href = href; else a.remove(); };
    setLink("nav-email", SITE.email ? "mailto:" + SITE.email : "");
    if ($("nav-email") && SITE.email) $("nav-email").textContent = SITE.email;
    const li = $("nav-linkedin");
    if (li) li.href = SITE.linkedin && !SITE.linkedin.includes("[") ? SITE.linkedin : "#";
    setLink("nav-github", SITE.github);
    setLink("nav-resume", SITE.resume);
    resumeViewer();
    navPill();
    const f = $("contact");
    if (f) {
      f.appendChild(el("div", { class: "wrap footer-inner" }, [
        el("p", { text: "© " + new Date().getFullYear() + " " + SITE.name }),
      ]));
    }
  }

  // ---------- home page ----------
  function home() {
    document.title = SITE.name + " · Engineering portfolio";
    $("headline").textContent = SITE.headline;
    $("intro").textContent = SITE.intro;
    $("hero-photo").appendChild(img(SITE.photo, SITE.name, "round"));

    const forKey = new URLSearchParams(location.search).get("for");
    const grid = $("project-grid");
    activeProjects().forEach((p) => {
      const href = "project.html?id=" + encodeURIComponent(p.id) + (forKey ? "&for=" + encodeURIComponent(forKey) : "");
      grid.appendChild(el("a", { class: "card", href: href }, [
        img(p.cover, p.title, "cover"),
        el("div", { class: "card-body" }, [
          el("div", { class: "card-top" }, [el("h3", { text: p.title }), statusBadge(p.status)]),
          el("p", { class: "muted small", text: p.role }),
          el("p", { text: p.summary }),
          el("div", { class: "tags" }, (p.tags || []).map((t) => el("span", { class: "tag", text: t }))),
        ]),
      ]));
    });

    (SITE.education || []).forEach((e) =>
      $("education").appendChild(el("li", {}, [el("strong", { text: e.school }), el("span", { class: "muted", text: e.detail })])));
    (SITE.certifications || []).forEach((c) => {
      const name = typeof c === "string" ? c : c.name;
      const file = typeof c === "string" ? "" : c.file;
      $("certs").appendChild(el("li", {}, [file
        ? el("a", { class: "doc-btn", href: file, "data-doc": file, "data-title": name }, [name, el("span", { class: "doc-tag", text: "PDF" })])
        : name]));
    });
    Object.entries(SITE.skills || {}).forEach(([group, list]) => {
      $("skills").appendChild(el("div", { class: "skill-group" }, [
        el("p", { class: "small muted", text: group }),
        el("div", { class: "tags" }, list.map((s) => el("span", { class: "tag", text: s }))),
      ]));
    });
  }

  // ---------- project page pieces ----------
  function hero(p) {
    if (!p.hero) return null;
    if (p.hero.type === "video") {
      const v = el("video", { src: p.hero.src, poster: p.hero.poster || null, autoplay: true, muted: true, loop: true, playsinline: true });
      v.muted = true;
      const box = el("div", { class: "media hero-media" }, [v]);
      v.addEventListener("error", () => { box.replaceWith(img(p.hero.poster || p.cover, p.title, "hero-media")); });
      return box;
    }
    return img(p.hero.src, p.title, "hero-media");
  }

  function videoBlock(list) {
    const items = list.map((v) => {
      let player;
      if (v.type === "youtube") {
        const placeholderId = !v.src || v.src.startsWith("[");
        // shape: "portrait" for phone-held video, "landscape" (default) for wide video
        // shape: "portrait" (9:16), "square", landscape (default), or an exact "width / height" like "1080 / 1208"
        const ar = /\d\s*\/\s*\d/.test(v.shape || "") ? v.shape : v.shape === "portrait" ? "9 / 16" : v.shape === "square" ? "1 / 1" : "16 / 9";
        const [aw, ah] = ar.split("/").map(Number);
        const sizeStyle = "--ar:" + ar + ";width:min(100%, calc(80vh * " + (aw / ah).toFixed(4) + "))";
        player = placeholderId
          ? el("div", { class: "media placeholder yt", style: sizeStyle }, [el("span", { text: "Add YouTube video ID" })])
          : el("div", { class: "media yt", style: sizeStyle }, [el("iframe", {
              src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.src),
              title: v.title || "Video", loading: "lazy", allowfullscreen: true,
              allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture",
            })]);
      } else {
        const video = el("video", { src: v.src, poster: v.poster || null, controls: true, preload: "metadata", playsinline: true });
        player = el("div", { class: "media vid-natural" }, [video]);
        video.addEventListener("error", () => {
          player.innerHTML = "";
          player.classList.add("placeholder");
          player.appendChild(el("span", { text: "Add video: " + v.src }));
        });
      }
      return el("figure", { class: "video" }, [player, el("figcaption", { text: v.title || "" })]);
    });
    return [el("div", { class: "video-stack" }, items)]; // one per row, top to bottom, like the photos
  }

  // Design figures: one large framed photo per row, top to bottom in chronological order
  function figures(list) {
    const lb = $("lightbox");
    const total = String(list.length).padStart(2, "0");
    return el("div", { class: "gallery-stack" }, list.map((f, i) => {
      const m = img(f.src, f.title || f.caption);
      m.classList.add("full-shot");
      m.addEventListener("click", () => {
        if (m.classList.contains("placeholder") || !lb.showModal) return;
        lb.querySelector("img").src = f.src;
        lb.querySelector("p").textContent = [f.title, f.caption].filter(Boolean).join(" · ");
        lb.showModal();
      });
      return el("figure", { class: "shot reveal-up" }, [
        m,
        el("figcaption", {}, [
          el("span", { class: "shot-no", text: String(i + 1).padStart(2, "0") + " / " + total }),
          el("span", { class: "shot-text" }, [
            f.title ? el("strong", { text: f.title }) : null,
            f.caption ? el("span", { text: f.caption }) : null,
          ]),
        ]),
      ]);
    }));
  }




  function results(r) {
    const head = el("tr", {}, ["Metric", "Target", "Measured"].map((h) => el("th", { text: h })));
    const rows = r.rows.map(([m, t, meas, s]) =>
      el("tr", {}, [el("td", { text: m }), el("td", { text: t }), el("td", { class: "res-" + (s || ""), text: meas })]));
    return [
      el("div", { class: "table-wrap" }, [el("table", {}, [el("thead", {}, [head]), el("tbody", {}, rows)])]),
      r.note ? el("p", { class: "muted small", text: r.note }) : null,
    ];
  }

  function fileRow(name, detail, path, icon, download) {
    return el("a", { class: "file-row", href: path, target: download ? null : "_blank", rel: "noopener", download: download ? true : null }, [
      el("span", { class: "file-icon", text: icon }),
      el("span", { class: "file-name" }, [el("strong", { text: name }), el("span", { class: "muted small", text: detail || "" })]),
      el("span", { class: "file-action", text: download ? "Download" : "Open" }),
    ]);
  }

  function pdfViewer(path) {
    const box = el("div", { class: "pdf-box" }, [el("object", { data: path + "#view=FitH", type: "application/pdf" }, [
      el("p", { class: "muted small pdf-fallback" }, ["Your browser can't show the PDF here. ", el("a", { href: path, target: "_blank", rel: "noopener", text: "Open the drawings" })]),
    ])]);
    fetch(path, { method: "HEAD" }).then((r) => { if (!r.ok) throw 0; }).catch(() => {
      box.className = "placeholder";
      box.textContent = "Add drawing PDF: " + path;
    });
    return [
      box,
      fileRow("Drawing set", "PDF", path, "PDF", true),
    ];
  }

  // ---------- project page ----------
  function project() {
    const id = new URLSearchParams(location.search).get("id");
    const p = PROJECTS.find((x) => x.id === id) || activeProjects()[0];
    const root = $("project");
    if (!p) { root.appendChild(el("p", { text: "Project not found." })); return; }
    document.title = p.title + " · " + SITE.name;

    const blocks = [];

    blocks.push(el("div", { class: "proj-head" }, [
      el("a", { class: "muted small back", href: "index.html#projects", text: "← All projects" }),
      el("div", { class: "card-top" }, [el("h1", { text: p.title }), statusBadge(p.status)]),
      el("p", { class: "muted", text: [p.role, p.dates].filter(Boolean).join(" · ") }),
      el("div", { class: "tags" }, (p.tags || []).map((t) => el("span", { class: "tag", text: t }))),
    ]));

    blocks.push(hero(p));




    if (p.overview || has(p.constraints)) {
      blocks.push(section("Overview", [
        p.overview ? el("p", { text: p.overview }) : null,
        has(p.constraints) ? el("h3", { text: "Problem and constraints" }) : null,
        has(p.constraints) ? el("ul", {}, p.constraints.map((c) => el("li", { text: c }))) : null,
      ], "overview"));
    }

    if (has(p.decisions) || has(p.figures)) {
      blocks.push(section("Design", [
        ...(p.decisions || []).map((d) => el("div", { class: "decision" }, [el("p", { class: "q", text: d.q }), el("p", { text: d.a })])),
        has(p.figures) ? figures(p.figures) : null,
      ], "design"));
    }

    if (has(p.videos)) blocks.push(section("Videos", videoBlock(p.videos), "videos"));
    if (p.results && has(p.results.rows)) blocks.push(section("Results", results(p.results), "results"));
    if (p.drawings) blocks.push(section("Drawings", pdfViewer(p.drawings), "drawings"));
    if (has(p.documents)) blocks.push(section("Documents", [el("div", { class: "files" }, p.documents.map((d) => {
      const isPdf = /\.pdf$/i.test(d.path);
      return fileRow(d.name, d.detail, d.path, isPdf ? "PDF" : "FILE", !isPdf);
    }))], "documents"));
    if (has(p.links)) blocks.push(section("Links", [el("div", { class: "files" }, p.links.map((l) =>
      fileRow(l.name, l.detail || l.url.replace(/^https?:\/\//, ""), l.url, "LINK", false)))], "links"));
    if (has(p.lessons)) blocks.push(section("Lessons learned", [el("ul", {}, p.lessons.map((l) => el("li", { text: l })))], "lessons"));

    // previous / next project
    const list = activeProjects();
    const idx = list.findIndex((x) => x.id === p.id);
    if (list.length > 1 && idx > -1) {
      const next = list[(idx + 1) % list.length];
      const forKey = new URLSearchParams(location.search).get("for");
      blocks.push(el("a", { class: "next-proj", href: "project.html?id=" + encodeURIComponent(next.id) + (forKey ? "&for=" + encodeURIComponent(forKey) : "") }, [
        el("span", { class: "muted small", text: "Next project" }), el("strong", { text: next.title + " →" }),
      ]));
    }

    blocks.filter(Boolean).forEach((b) => root.appendChild(b));

    const lb = $("lightbox");
    if (lb) {
      lb.querySelector("[data-close]").addEventListener("click", () => lb.close());
      lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    }
  }

  common();
  if (document.body.dataset.page === "home") home();
  if (document.body.dataset.page === "project") project();
  (function () {
    const items = document.querySelectorAll(".reveal-up");
    if (!("IntersectionObserver" in window)) { items.forEach((x) => x.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    items.forEach((x) => io.observe(x));
  })();
})();
