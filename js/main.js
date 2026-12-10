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

  // Photo groups (CAD model, analysis, physical assembly ...), stacked in chronological order.
  // Closed: a neat stack in order (photo 01 in front, 02, 03 ... lined up behind it).
  // Click: the stack spreads into a scrollable row.
  function photoGroups(groups) {
    const lb = $("lightbox");
    const enlarge = (f) => {
      if (!lb || !lb.showModal) return;
      lb.querySelector("img").src = f.src;
      lb.querySelector("p").textContent = [f.title, f.caption].filter(Boolean).join(" · ");
      lb.showModal();
    };
    const nn = (i) => String(i + 1).padStart(2, "0");
    return el("div", { class: "photo-groups" }, groups.filter((g) => has(g.photos)).map((g, gi) => {
      const n = g.photos.length;
      const head = el("div", { class: "group-head" }, [
        el("span", { class: "group-no", text: nn(gi) }),
        el("h3", { text: g.title }),
        el("span", { class: "group-count", text: n + (n === 1 ? " photo" : " photos") }),
      ]);

      // neat stack: front card = photo 01, the next photos line up behind it in order
      const shown = g.photos.slice(0, 4);
      const deck = el("button", { class: "deck", "aria-label": "Open " + g.title + " photos", style: "--n:" + shown.length },
        shown.map((f, i) => el("span", { class: "deck-card", style: "--i:" + i + ";z-index:" + (10 - i) }, [img(f.src, f.title)]))
          .concat([el("span", { class: "deck-hint" }, [
            el("span", { class: "group-no", text: "01" }), (g.photos[0].title || ""),
            el("span", { class: "deck-more" }, [n > 1 ? "View all " + n : "Enlarge", el("span", { class: "chev", text: "→" })]),
          ])]));

      // scrollable row, in the same order
      const track = el("div", { class: "strip-track" }, g.photos.map((f, i) => {
        const m = img(f.src, f.title || f.caption);
        m.addEventListener("click", () => { if (!m.classList.contains("placeholder")) enlarge(f); });
        return el("figure", { class: "strip-item", style: "--d:" + i * 70 + "ms" }, [
          el("p", { class: "strip-title" }, [el("span", { class: "group-no", text: nn(i) }), f.title || ""]),
          m,
        ]);
      }));
      const prev = el("button", { class: "strip-nav", "aria-label": "Previous photo", text: "←" });
      const next = el("button", { class: "strip-nav", "aria-label": "Next photo", text: "→" });
      const close = el("button", { class: "strip-close", text: "Stack photos" });
      const step = () => {
        const it = track.querySelector(".strip-item");
        return it ? it.offsetWidth + 22 : track.clientWidth * 0.8;
      };
      prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
      next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
      const strip = el("div", { class: "strip" }, [track, el("div", { class: "strip-bar" }, [prev, next, close])]);

      const box = el("div", { class: "photo-group reveal-up" + (n === 1 ? " single" : "") }, [head, g.note ? el("p", { class: "group-note", text: g.note }) : null, deck, strip]);
      deck.addEventListener("click", () => {
        if (n === 1) { enlarge(g.photos[0]); return; }
        box.classList.add("open");
        track.scrollLeft = 0;
      });
      close.addEventListener("click", () => {
        box.classList.remove("open");
        head.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return box;
    }));
  }

  // Videos as the same neat stack: thumbnails in order, click spreads them into a row of players
  function videoStack(list) {
    const nn = (i) => String(i + 1).padStart(2, "0");
    const isYT = (v) => v.type === "youtube" && v.src && !v.src.startsWith("[");
    const ratio = (v) => {
      const s = v.shape || "";
      if (/\d\s*\/\s*\d/.test(s)) { const [a, b] = s.split("/").map(Number); return a / b; }
      return s === "portrait" ? 9 / 16 : s === "square" ? 1 : 16 / 9;
    };
    const thumb = (v) => {
      const src = isYT(v) ? "https://i.ytimg.com/vi/" + encodeURIComponent(v.src) + "/hqdefault.jpg" : (v.poster || "");
      const box = el("span", { class: "vthumb" }, [src ? el("img", { src: src, alt: v.title || "Video", loading: "lazy" }) : null, el("span", { class: "play", text: "▶" })]);
      return box;
    };
    const player = (v) => {
      const r = ratio(v);
      const style = "aspect-ratio:" + r + ";height:min(58vh, 520px);max-width:min(80vw, 900px)";
      if (isYT(v)) return el("div", { class: "vplayer", style: style }, [el("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.src) + "?rel=0",
        title: v.title || "Video", loading: "lazy", allowfullscreen: true,
        allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture",
      })]);
      if (v.type === "file") return el("div", { class: "vplayer", style: style }, [el("video", { src: v.src, poster: v.poster || null, controls: true, preload: "metadata", playsinline: true })]);
      return el("div", { class: "vplayer placeholder", style: style }, [el("span", { text: "Add YouTube video ID" })]);
    };
    const n = list.length;
    const shown = list.slice(0, 4);
    const deck = el("button", { class: "deck vdeck", "aria-label": "Open videos", style: "--n:" + shown.length },
      shown.map((v, i) => el("span", { class: "deck-card", style: "--i:" + i + ";z-index:" + (10 - i) }, [thumb(v)]))
        .concat([el("span", { class: "deck-hint" }, [
          el("span", { class: "group-no", text: "01" }), list[0].title || "",
          el("span", { class: "deck-more" }, [n > 1 ? "Watch all " + n : "Play", el("span", { class: "chev", text: "→" })]),
        ])]));
    const track = el("div", { class: "strip-track" }, list.map((v, i) => el("figure", { class: "strip-item", style: "--d:" + i * 70 + "ms" }, [
      el("p", { class: "strip-title" }, [el("span", { class: "group-no", text: nn(i) }), v.title || ""]),
      player(v),
    ])));
    const prev = el("button", { class: "strip-nav", "aria-label": "Previous video", text: "←" });
    const next = el("button", { class: "strip-nav", "aria-label": "Next video", text: "→" });
    const close = el("button", { class: "strip-close", text: "Stack videos" });
    const step = () => { const it = track.querySelector(".strip-item"); return it ? it.offsetWidth + 22 : track.clientWidth * 0.8; };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    const strip = el("div", { class: "strip" }, [track, el("div", { class: "strip-bar" }, n > 1 ? [prev, next, close] : [close])]);
    const head = el("div", { class: "group-head" }, [el("span", { class: "group-count", text: n + (n === 1 ? " video" : " videos") })]);
    const box = el("div", { class: "photo-group reveal-up" + (n === 1 ? " single" : "") }, [head, deck, strip]);
    deck.addEventListener("click", () => { box.classList.add("open"); track.scrollLeft = 0; });
    close.addEventListener("click", () => {
      box.classList.remove("open");
      track.querySelectorAll("iframe").forEach((f) => { f.src = f.src; }); // stop playback
      track.querySelectorAll("video").forEach((v) => v.pause());
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return el("div", { class: "photo-groups" }, [box]);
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
        el("p", { class: "shot-head" }, [
          el("span", { class: "shot-no", text: String(i + 1).padStart(2, "0") }),
          f.title || f.caption || "",
        ]),
        m,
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
    ]));

    blocks.push(hero(p));

    const paras = (x) => (Array.isArray(x) ? x : x ? [x] : []).map((t) => el("p", { text: t }));

    // 1. Overview: one continuous write-up (a string, or a list of paragraphs)
    if (has(p.overview)) blocks.push(section("Overview", paras(p.overview), "overview"));

    // 2. Key data: a short list of numbers or facts
    if (has(p.data)) blocks.push(section("Data", [el("ul", { class: "data-bullets" }, p.data.map((d) =>
      el("li", {}, [el("span", { class: "data-label", text: d.label + ": " }), d.value])))], "data"));

    // 3. Photos, top to bottom in chronological order
    if (has(p.photoGroups)) blocks.push(section("Photos", [photoGroups(p.photoGroups)], "photos"));
    else if (has(p.figures)) blocks.push(section("Photos", [figures(p.figures)], "photos"));

    // 4. Videos
    if (has(p.videos)) blocks.push(section("Videos", [videoStack(p.videos)], "videos"));

    // 5. PDF files (drawings, reports): open in the viewer with Download
    const pdfs = (p.drawings ? [{ name: "Drawing set", path: p.drawings }] : []).concat(p.documents || []);
    if (has(pdfs)) blocks.push(section("Documents", [el("div", { class: "files" }, pdfs.map((d) => {
      const row = fileRow(d.name, d.detail || "PDF", d.path, "PDF", false);
      row.setAttribute("data-doc", d.path);
      row.setAttribute("data-title", d.name);
      return row;
    }))], "documents"));

    // 6. Conclusion
    if (has(p.conclusion)) blocks.push(section("Outcomes", paras(p.conclusion), "conclusion"));

    // 7. Links (GitHub etc.)
    if (has(p.links)) blocks.push(section("Links", [el("div", { class: "files" }, p.links.map((l) =>
      fileRow(l.name, l.detail || l.url.replace(/^https?:\/\//, ""), l.url, "LINK", false)))], "links"));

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
