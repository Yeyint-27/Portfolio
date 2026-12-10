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
        player = placeholderId
          ? el("div", { class: "media placeholder ratio" }, [el("span", { text: "Add YouTube video ID" })])
          : el("div", { class: "media ratio" }, [el("iframe", {
              src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v.src),
              title: v.title || "Video", loading: "lazy", allowfullscreen: true,
              allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture",
            })]);
      } else {
        const video = el("video", { src: v.src, poster: v.poster || null, controls: true, preload: "metadata", playsinline: true });
        player = el("div", { class: "media ratio" }, [video]);
        video.addEventListener("error", () => {
          player.innerHTML = "";
          player.classList.add("placeholder");
          player.appendChild(el("span", { text: "Add video: " + v.src }));
        });
      }
      return el("figure", { class: "video" }, [player, el("figcaption", { text: v.title || "" })]);
    });
    const [first, ...rest] = items;
    return [first, rest.length ? el("div", { class: "grid two" }, rest) : null];
  }

  function figures(list) {
    const lb = $("lightbox");
    return el("div", { class: "grid two" }, list.map((f) => {
      const m = img(f.src, f.caption);
      m.classList.add("zoomable");
      m.addEventListener("click", () => {
        if (m.classList.contains("placeholder") || !lb.showModal) return;
        lb.querySelector("img").src = f.src;
        lb.querySelector("p").textContent = f.caption || "";
        lb.showModal();
      });
      return el("figure", {}, [m, el("figcaption", { text: f.caption || "" })]);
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

  function cadBlock(c) {
    const out = [];
    if (c.onshape) {
      out.push(el("div", { class: "media ratio" }, [el("iframe", { src: c.onshape, title: "Onshape model", loading: "lazy", allowfullscreen: true })]));
    } else if (c.viewer) {
      const mv = el("model-viewer", { src: c.viewer, "camera-controls": true, "auto-rotate": true, "shadow-intensity": "0.6", exposure: "1", alt: "3D model" });
      const box = el("div", { class: "viewer3d" }, [mv, el("p", { class: "viewer-hint small", text: "Drag to rotate · scroll or pinch to zoom" })]);
      const missing = () => {
        box.innerHTML = "";
        box.classList.add("placeholder");
        box.appendChild(el("span", { text: "Add 3D model (.glb): " + c.viewer }));
      };
      mv.addEventListener("error", missing);
      fetch(c.viewer, { method: "HEAD" }).then((r) => { if (!r.ok) missing(); }).catch(missing);
      out.push(box);
    }
    if (has(c.files)) {
      out.push(el("div", { class: "files" }, c.files.map((f) => fileRow(f.name, f.format, f.path, "CAD", true))));
    }
    return out;
  }

  function codeBlock(c) {
    const out = [];
    if (c.repo) out.push(fileRow("Source repository", c.repo.replace(/^https?:\/\//, ""), c.repo, "GIT", false));
    if (!has(c.files)) return out;

    const tabs = el("div", { class: "code-tabs", role: "tablist" });
    const desc = el("p", { class: "muted small code-desc" });
    const code = el("code");
    const pre = el("pre", { class: "code-pre" }, [code]);
    const copyBtn = el("button", { class: "btn small", text: "Copy" });
    const dlLink = el("a", { class: "btn small", text: "Download", download: true });
    let current = "";

    function show(f, tab) {
      tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      desc.textContent = f.desc || "";
      dlLink.href = f.path;
      code.className = "language-" + (f.lang || "none");
      code.textContent = "Loading " + f.name + "…";
      fetch(f.path)
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then((t) => { current = t; code.textContent = t; if (window.Prism) Prism.highlightElement(code); })
        .catch(() => {
          current = "";
          code.textContent = "Couldn't load " + f.path + ".\nAdd the file, or preview the site through a local server (see README).";
        });
    }

    copyBtn.addEventListener("click", () => {
      if (!current || !navigator.clipboard) return;
      navigator.clipboard.writeText(current).then(() => {
        copyBtn.textContent = "Copied";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
      });
    });

    c.files.forEach((f, i) => {
      const tab = el("button", { role: "tab", text: f.name, "aria-selected": "false" });
      tab.addEventListener("click", () => show(f, tab));
      tabs.appendChild(tab);
      if (i === 0) setTimeout(() => show(f, tab), 0);
    });

    out.push(el("div", { class: "code-box" }, [
      el("div", { class: "code-head" }, [tabs, el("div", { class: "code-actions" }, [copyBtn, dlLink])]),
      desc, pre,
    ]));
    return out;
  }

  function pdfViewer(path) {
    return [
      el("div", { class: "pdf-box" }, [el("object", { data: path + "#view=FitH", type: "application/pdf" }, [
        el("p", { class: "muted small pdf-fallback" }, ["Your browser can't show the PDF here. ", el("a", { href: path, target: "_blank", rel: "noopener", text: "Open the drawings" })]),
      ])]),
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

    if (has(p.stats)) blocks.push(el("div", { class: "stats" }, p.stats.map((s) =>
      el("div", { class: "stat" }, [el("p", { class: "small muted", text: s.label }), el("p", { class: "stat-val", text: s.value })]))));

    // jump links to sections that exist
    const nav = [
      ["Overview", p.overview], ["Design", has(p.decisions) || has(p.figures)], ["Videos", has(p.videos)],
      ["Results", p.results], ["CAD", p.cad], ["Code", p.code && (has(p.code.files) || p.code.repo)],
      ["Drawings", p.drawings], ["Documents", has(p.documents)],
    ].filter(([, ok]) => ok);
    if (nav.length > 2) blocks.push(el("nav", { class: "jump" }, nav.map(([n]) => el("a", { href: "#" + n.toLowerCase(), text: n }))));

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
    if (p.cad) blocks.push(section("CAD", cadBlock(p.cad), "cad"));
    if (p.code && (has(p.code.files) || p.code.repo)) blocks.push(section("Code", codeBlock(p.code), "code"));
    if (p.drawings) blocks.push(section("Drawings", pdfViewer(p.drawings), "drawings"));
    if (has(p.documents)) blocks.push(section("Documents", [el("div", { class: "files" }, p.documents.map((d) => {
      const isPdf = /\.pdf$/i.test(d.path);
      return fileRow(d.name, d.detail, d.path, isPdf ? "PDF" : "FILE", !isPdf);
    }))], "documents"));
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
})();
