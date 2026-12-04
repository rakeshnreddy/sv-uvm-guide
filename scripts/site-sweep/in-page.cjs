"use strict";

// Runs inside the page (page.evaluate(installSweep)). Self-contained: it may
// not close over anything in Node. It defines window.__sweep with:
//   overflow(opts)        horizontal overflow and clipping at the current width
//   collectTexts(opts)    every visible text run, form value and placeholder
//   measureStep(opts)     contrast of the runs whose probe point is in view now
//   describe(ids)         descriptors for runs measured from pixels
//   markFloats(on)        hide fixed/sticky boxes (they cover scrolled content)
function installSweep() {
  if (window.__sweep) return true;
  const IGNORE =
    "nextjs-portal,[data-nextjs-toast],[data-nextjs-dialog-overlay],[data-nextjs-dev-tools-button]," +
    "#__next-build-watcher,[data-next-badge-root],[data-next-mark],script,style,noscript,template,head";
  let cache = new Map();
  const cs = (el) => {
    let s = cache.get(el);
    if (!s) {
      s = getComputedStyle(el);
      cache.set(el, s);
    }
    return s;
  };
  const reset = () => {
    cache = new Map();
    visCache = new Map();
  };
  const ignored = (el) => !!el.closest(IGNORE);

  // ---------- colour ----------
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const colourCache = new Map();
  function parseColor(value) {
    if (!value || value === "none") return null;
    if (colourCache.has(value)) return colourCache.get(value);
    let out = null;
    const m = value.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
    if (m) {
      let a = m[4] == null ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
      out = [+m[1], +m[2], +m[3], a];
    } else if (value === "transparent") out = [0, 0, 0, 0];
    else {
      // oklch(), color(), hsl() and the rest: let the canvas convert to sRGB.
      // Paint over black and over white to recover alpha without guessing.
      const read = (base) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, 1, 1);
        ctx.fillStyle = "#000";
        ctx.fillStyle = value;
        ctx.fillRect(0, 0, 1, 1);
        return ctx.getImageData(0, 0, 1, 1).data;
      };
      const k = read("#000"),
        w = read("#fff");
      const a = Math.max(0, Math.min(1, 1 - (w[0] - k[0]) / 255));
      out = a > 0 ? [k[0] / a, k[1] / a, k[2] / a, a] : [0, 0, 0, 0];
    }
    colourCache.set(value, out);
    return out;
  }
  const lin = (v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const ratio = (a, b) => {
    const x = lum(a),
      y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const hex = (c) =>
    "#" + c.slice(0, 3).map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("") +
    (c[3] != null && c[3] < 0.999 ? Math.round(c[3] * 255).toString(16).padStart(2, "0") : "");
  // Premultiplied "over".
  const over = (top, bottom) => [
    top[0] + bottom[0] * (1 - top[3]),
    top[1] + bottom[1] * (1 - top[3]),
    top[2] + bottom[2] * (1 - top[3]),
    top[3] + bottom[3] * (1 - top[3]),
  ];
  const premul = (c, extra = 1) => {
    const a = c[3] * extra;
    return [c[0] * a, c[1] * a, c[2] * a, a];
  };

  // ---------- visibility ----------
  let visCache = new Map();
  // Visible to a sighted reader: not hidden, not opacity 0, not the
  // screen-reader-only pattern (clip rect or clip-path inset(50%)).
  function visible(el) {
    if (visCache.has(el)) return visCache.get(el);
    let ok = true;
    const s0 = cs(el);
    if (s0.visibility !== "visible" || s0.display === "none") ok = false;
    for (let n = el; ok && n && n.nodeType === 1; n = n.parentElement) {
      if (visCache.get(n) === false) {
        ok = false;
        break;
      }
      const s = cs(n);
      if (s.display === "none" || Number(s.opacity) === 0 || s.contentVisibility === "hidden") ok = false;
      else if (s.clip && s.clip !== "auto" && /absolute|fixed/.test(s.position)) ok = false;
      else if (/^inset\(50%/.test(s.clipPath)) ok = false;
      else if (n.classList && n.classList.contains("sr-only")) ok = false;
      // Inside a closed <details>, outside its summary: not rendered.
      else if (n.localName === "details" && !n.open && n !== el && !(el.closest("summary") && el.closest("summary").parentElement === n)) ok = false;
    }
    visCache.set(el, ok);
    return ok;
  }
  const opacityChain = (el) => {
    let a = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) a *= Number(cs(n).opacity);
    return a;
  };
  const decorative = (el) => !!el.closest('[aria-hidden="true"],[inert]');

  // ---------- descriptors ----------
  const GENERIC =
    /^(?:Link|LinkComponent|Slot|SlotClone|Slottable|Primitive.*|Presence|Portal|Fragment|Suspense|.*Boundary|.*Router|.*Provider|.*Context|.*Handler|RenderFromTemplateContext|HotReload|ReactDevOverlay|ServerRoot|Root|AppRouter|MotionComponent|ForwardRef|Anonymous|DevRootNotFound|Image|ImageElement|_c\d*|[a-z].*)$/;
  function componentOf(el) {
    for (let n = el; n; n = n.parentElement) {
      const key = Object.keys(n).find((k) => k.startsWith("__reactFiber$"));
      if (!key) continue;
      for (let f = n[key]; f; f = f.return) {
        const t = f.type;
        let name = null;
        if (typeof t === "function") name = t.displayName || t.name;
        else if (t && typeof t === "object")
          name = t.displayName || (t.render && (t.render.displayName || t.render.name)) || (t.type && (t.type.displayName || t.type.name));
        if (name && !GENERIC.test(name)) return name;
      }
      return null;
    }
    return null;
  }
  function where(el) {
    const slot = el.closest("[data-mdx-interactive]");
    if (slot) return "interactive:" + slot.getAttribute("data-mdx-interactive");
    const diagram = el.closest("[data-diagram]");
    if (diagram) return "diagram:" + diagram.getAttribute("data-diagram");
    if (el.closest("pre,[data-rehype-pretty-code-figure]")) return "code block";
    if (el.closest("[data-lesson-article]")) return "lesson prose";
    if (el.closest('header,nav,footer,[role="banner"],[role="navigation"],[role="contentinfo"]')) return "site chrome";
    return "page";
  }
  function elementKind(el) {
    if (el.closest("pre")) return "pre";
    if (el.closest(".katex,.katex-display,math,mjx-container")) return "math";
    if (el.closest("table")) return "table";
    if (el.closest("svg") || el.localName === "svg") return "svg";
    if (el.closest("picture") || el.localName === "img") return "image";
    if (el.localName === "canvas" || el.localName === "iframe" || el.localName === "video") return el.localName;
    if (el.closest("code")) return "code";
    if (/^(input|textarea|select|button)$/.test(el.localName)) return el.localName;
    return el.localName;
  }
  const classesOf = (el) => {
    const c = el.getAttribute && el.getAttribute("class");
    return c ? c.trim().split(/\s+/) : [];
  };
  const sig = (el) => {
    if (!el || el.nodeType !== 1) return "";
    const cls = classesOf(el).filter((c) => !/^(?:hover|focus|focus-visible|active|group-hover|peer|aria-|data-)/.test(c));
    return el.localName + (cls.length ? "." + cls.slice(0, 5).join(".") : "");
  };
  function cssPath(el) {
    const parts = [];
    for (let n = el; n && n.nodeType === 1 && n !== document.documentElement; n = n.parentElement) {
      if (n.id && !/[:\s]/.test(n.id) && document.querySelectorAll("#" + CSS.escape(n.id)).length === 1) {
        parts.unshift("#" + CSS.escape(n.id));
        break;
      }
      if (n === document.body) {
        parts.unshift("body");
        break;
      }
      let i = 1;
      for (let s = n.previousElementSibling; s; s = s.previousElementSibling) if (s.localName === n.localName) i++;
      parts.unshift(n.localName + ":nth-of-type(" + i + ")");
    }
    return parts.join(" > ");
  }
  const docRect = (r) => ({
    x: Math.round(r.left + scrollX),
    y: Math.round(r.top + scrollY),
    width: Math.round(r.width),
    height: Math.round(r.height),
  });
  function describe(el) {
    return {
      selector: cssPath(el),
      label: sig(el),
      where: where(el),
      component: componentOf(el),
      elementKind: elementKind(el),
    };
  }
  const snippet = (s) => s.replace(/\s+/g, " ").trim().slice(0, 80);

  // ---------- overflow and clipping ----------
  const CB_RE = /paint|layout|strict|content/;
  function contextOf(node, mode) {
    for (; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
      const s = cs(node);
      const cbFixed =
        s.transform !== "none" || s.filter !== "none" || s.perspective !== "none" || CB_RE.test(s.contain) || /transform|filter/.test(s.willChange);
      const cbAbs = s.position !== "static" || cbFixed;
      const participates = mode === "fixed" ? cbFixed : mode === "absolute" ? cbAbs : true;
      if (!participates) continue;
      if (/hidden|clip/.test(s.overflowX) || /paint|strict|content/.test(s.contain)) return { type: "clip", node };
      if (/auto|scroll/.test(s.overflowX)) return { type: "scroll", node };
      mode = s.position === "absolute" ? "absolute" : s.position === "fixed" ? "fixed" : "static";
    }
    return { type: mode === "fixed" ? "fixed" : "viewport" };
  }
  const posMode = (el) => {
    const p = cs(el).position;
    return p === "absolute" ? "absolute" : p === "fixed" ? "fixed" : "static";
  };
  function clipBox(node) {
    const r = node.getBoundingClientRect();
    const left = r.left + node.clientLeft;
    return { left, right: left + node.clientWidth };
  }
  // Follow a box up through its clip and scroll contexts and say what
  // happens to it: null (fine), or {kind, side, amount, clipper}.
  function fate(box, start, mode, vw, viewportHides) {
    let { left, right } = box;
    let node = start;
    for (let guard = 0; guard < 60; guard++) {
      const c = contextOf(node, mode);
      if (c.type === "clip") {
        const b = clipBox(c.node);
        if (right > b.right + 1 && left < b.right - 1)
          return { kind: "clipped", side: "right", amount: right - b.right, clipper: c.node };
        if (left < b.left - 1 && right > b.left + 1)
          return { kind: "clipped", side: "left", amount: b.left - left, clipper: c.node };
        left = Math.max(left, b.left);
        right = Math.min(right, b.right);
        if (right <= left) return null; // wholly hidden on purpose (carousel slide, closed panel)
        node = c.node.parentElement;
        mode = posMode(c.node);
        continue;
      }
      if (c.type === "scroll") {
        const r = c.node.getBoundingClientRect();
        left = r.left;
        right = r.right;
        node = c.node.parentElement;
        mode = posMode(c.node);
        continue;
      }
      if (left < -1 && right > 1) return { kind: "clipped", side: "left", amount: -left, clipper: null, viewport: true };
      if (right > vw + 1) {
        if (c.type === "fixed" || viewportHides)
          return left < vw - 1 ? { kind: "clipped", side: "right", amount: right - vw, clipper: null, viewport: true, fixed: c.type === "fixed" } : null;
        return { kind: "overflow", side: "right", amount: right - vw, viewportEdge: true };
      }
      return null;
    }
    return null;
  }
  const REPLACED = /^(img|svg|canvas|video|iframe|input|select|textarea|object|embed|audio)$/;

  function overflow(opts = {}) {
    reset();
    const root = opts.root ? document.querySelector(opts.root) : document.body;
    const html = document.documentElement,
      body = document.body;
    const vw = html.clientWidth;
    const pageScroll = Math.max(html.scrollWidth, body.scrollWidth) - vw;
    const viewportHides = /hidden|clip/.test(cs(html).overflowX) || /hidden|clip/.test(cs(body).overflowX);
    const hits = new Map(); // origin element -> instance
    const add = (contentEl, res, rect, text, invisible) => {
      // Origin: the outermost box that crosses the same edge while its parent
      // does not; everything inside it is one instance.
      const boundary = res.clipper || body;
      const crosses = (n) => {
        const r = n.getBoundingClientRect();
        if (!r.width && !r.height) return false;
        if (res.clipper) {
          const b = clipBox(res.clipper);
          return res.side === "right" ? r.right > b.right + 1 : r.left < b.left - 1;
        }
        return res.side === "right" ? r.right > vw + 1 : r.left < -1;
      };
      // A box inside a scroller or clip box may not cross itself: start from
      // the first box up the tree that does.
      let first = contentEl;
      while (first && first !== boundary && first !== body && !crosses(first)) first = first.parentElement;
      let origin = contentEl;
      if (first && first !== boundary && first !== body) {
        origin = first;
        for (let n = first.parentElement; n && n !== boundary && n !== body; n = n.parentElement) {
          if (crosses(n)) origin = n;
          else break;
        }
      }
      const key = res.kind + "|" + (res.clipper ? cssPath(res.clipper) : "viewport");
      let byKind = hits.get(key);
      if (!byKind) hits.set(key, (byKind = new Map()));
      const prev = byKind.get(origin);
      if (prev) {
        prev.amount = Math.max(prev.amount, res.amount);
        prev.contents++;
        if (!prev.text && text) prev.text = text;
        return;
      }
      byKind.set(origin, {
        kind: res.kind,
        side: res.side,
        amount: res.amount,
        contents: 1,
        origin,
        deepest: contentEl,
        clipper: res.clipper,
        viewport: !!res.viewport,
        fixed: !!res.fixed,
        text,
        invisible: !!invisible,
        rect: origin.getBoundingClientRect(),
      });
    };
    const scan = (includeInvisible) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          if (n.nodeType === 1) {
            if (n.matches(IGNORE)) return NodeFilter.FILTER_REJECT;
            if (n.parentElement && n.parentElement.closest("svg")) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
          }
          return n.parentElement && !n.parentElement.closest("svg,textarea,select,option") && n.textContent.trim()
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT;
        },
      });
      while (walker.nextNode()) {
        const n = walker.currentNode;
        if (n.nodeType === 3) {
          const el = n.parentElement;
          const vis = visible(el);
          if (!vis && !includeInvisible) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          for (const r of range.getClientRects()) {
            if (r.width <= 0 || r.height <= 0) continue;
            const res = fate({ left: r.left, right: r.right }, el, "static", vw, viewportHides);
            if (!res) continue;
            if (res.kind === "overflow" && pageScroll <= 1) continue;
            if (res.kind === "clipped" && (!vis || decorative(el))) continue;
            // Ellipsis truncation is designed; keep it, but say so.
            if (res.kind === "clipped" && res.clipper && cs(res.clipper).textOverflow === "ellipsis") res.ellipsis = true;
            add(el, res, r, snippet(n.textContent), !vis);
            break;
          }
          continue;
        }
        const el = n;
        if (el === body) continue;
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) continue;
        const vis = visible(el);
        if (!vis && !includeInvisible) continue;
        const res = fate({ left: r.left, right: r.right }, el.parentElement, posMode(el), vw, viewportHides);
        if (!res) continue;
        if (res.kind === "overflow") {
          if (pageScroll <= 1) continue;
          add(el, res, r, "", !vis);
        } else if (vis && REPLACED.test(el.localName) && !decorative(el)) {
          add(el, res, r, el.getAttribute("alt") || el.getAttribute("aria-label") || "", false);
        }
      }
    };
    scan(false);
    let all = [...hits.values()].flatMap((m) => [...m.values()]);
    if (pageScroll > 1 && !all.some((h) => h.kind === "overflow") && !opts.root) {
      scan(true);
      all = [...hits.values()].flatMap((m) => [...m.values()]);
    }
    // An origin nested inside another origin of the same kind and clipper is
    // the same fault; keep the outer one.
    const out = all.filter(
      (h) => !all.some((o) => o !== h && o.kind === h.kind && o.clipper === h.clipper && o.origin.contains(h.origin)),
    );
    const instances = out.map((h) => ({
      kind: h.kind,
      side: h.side,
      amount: Math.round(h.amount),
      contents: h.contents,
      ellipsis: !!h.ellipsis,
      invisible: h.invisible,
      viewportClip: h.viewport,
      fixed: h.fixed,
      text: h.text || snippet(h.origin.textContent || "").slice(0, 60),
      rect: docRect(h.rect),
      ...describe(h.origin),
      deepest: cssPath(h.deepest),
      deepestLabel: sig(h.deepest),
      clipper: h.clipper ? { selector: cssPath(h.clipper), label: sig(h.clipper), rect: docRect(h.clipper.getBoundingClientRect()) } : null,
      selftest: !!h.origin.closest("[data-sweep-selftest]"),
      selftestCase: (h.origin.closest("[data-sweep-selftest]") || h.deepest.closest("[data-sweep-selftest]"))?.getAttribute("data-sweep-selftest") || null,
    }));
    if (pageScroll > 1 && !instances.some((i) => i.kind === "overflow"))
      instances.push({
        kind: "overflow",
        side: "right",
        amount: pageScroll,
        unattributed: true,
        text: "",
        rect: { x: 0, y: 0, width: vw + pageScroll, height: 0 },
        selector: "html",
        label: "html",
        where: "page",
        component: null,
        elementKind: "html",
      });
    return { vw, pageScroll, viewportHides, instances };
  }

  // ---------- contrast ----------
  let items = [];
  const COLOR_CLASS = /(?:^|:)(?:text|fill)-(?!(?:xs|sm|base|lg|[0-9]*xl|left|right|center|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$)/;
  const BG_CLASS = /(?:^|:)(?:bg|from|via|to)-(?!(?:clip|origin|fixed|local|scroll|repeat|no-repeat|cover|contain|auto|center|top|bottom|left|right)\b)/;
  function themedToken(el, re, theme) {
    const cls = classesOf(el).filter((c) => re.test(c) && !/^(?:hover|focus|focus-visible|active|group-hover|peer-|disabled):/.test(c));
    if (!cls.length) return null;
    const dark = cls.filter((c) => /(?:^|:)dark:/.test(c));
    const plain = cls.filter((c) => !/(?:^|:)dark:/.test(c));
    if (theme === "dark" && dark.length) return dark.join(" ");
    return (plain.length ? plain : cls).join(" ");
  }
  function fgSource(el, theme, svg) {
    let src = null;
    for (let n = el, i = 0; n && n.nodeType === 1 && i < 10; n = n.parentElement, i++) {
      const t = themedToken(n, svg ? /(?:^|:)(?:fill|text)-/ : COLOR_CLASS, theme);
      if (t) {
        src = t;
        break;
      }
      const st = n.getAttribute && n.getAttribute("style");
      if (st && /(?:^|;)\s*(?:color|fill)\s*:/.test(st)) {
        src = "style:" + (st.match(/(?:color|fill)\s*:\s*([^;]+)/) || [])[1];
        break;
      }
      if (svg && n.getAttribute("fill")) {
        src = "fill=" + n.getAttribute("fill");
        break;
      }
    }
    if (!src) src = "inherit:" + (el.closest(".prose") ? "prose " : "") + el.localName;
    const op = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      const t = classesOf(n).find((c) => /(?:^|:)opacity-\d/.test(c));
      if (t && Number(cs(n).opacity) < 1) op.push(t);
    }
    return src + (op.length ? " +" + op.join(" ") : "");
  }
  const layerSource = (el, theme) =>
    el ? themedToken(el, BG_CLASS, theme) || sig(el) + (componentOf(el) ? "@" + componentOf(el) : "") : "canvas";

  const TEXT_INPUT = /^(?:text|search|email|url|tel|number|password|date|datetime-local|month|time|week|)$/;
  // A run that is one graphic glyph (an "other symbol" such as ✓ ✕ ◆ ▶ ▼ ▲ ●,
  // a middle dot, a bullet, or ⊘) is a graphic, not text: WCAG 1.4.11 asks 3:1.
  // Math, currency and modifier symbols (+ = < | ~ $ ^ →) stay text, since a
  // lone operator is text in the operator figures; so do dashes and other
  // punctuation. Variation selectors are ignored.
  const SYMBOL = /^[\p{So}·•⊘]$/u;
  const isSymbol = (s) => {
    const g = [...String(s).replace(/[︎️\s]/g, "")];
    return g.length === 1 && SYMBOL.test(g[0]);
  };
  function clipTextSource(el) {
    for (let n = el, i = 0; n && n.nodeType === 1 && i < 4; n = n.parentElement, i++) {
      const s = cs(n);
      if ((s.webkitBackgroundClip || s.backgroundClip) === "text" && s.backgroundImage !== "none") return n;
    }
    return null;
  }
  // The box of one SVG text node in the viewport, from a Range over the node.
  // The element's own box is wrong for a run that shares its <text> with
  // tspans (a step number on its badge, then the label): getBoundingClientRect
  // of the <text> covers them all, so the run would be sampled over the badge.
  function svgRect(el, node) {
    try {
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const r = range.getBoundingClientRect();
        if (r.width > 0.5 && r.height > 0.5) return r;
      }
    } catch {}
    return el.getBoundingClientRect();
  }
  function collectTexts(opts = {}) {
    reset();
    items = [];
    const root = opts.root ? document.querySelector(opts.root) : document.body;
    const seenSvg = new Set();
    const disabled = (el) => !!el.closest(':disabled,[aria-disabled="true"],[data-disabled]:not([data-disabled="false"]),[inert]');
    const push = (it) => {
      const r = it.rects.find((q) => q.left + q.width / 2 >= 0 && q.left + q.width / 2 < innerWidth) || it.rects[0];
      it.probe = { x: r.left + r.width / 2, y: r.top + r.height / 2 + scrollY, w: r.width, h: r.height };
      it.rects = it.rects.map((q) => ({ x: q.left, y: q.top + scrollY, w: q.width, h: q.height }));
      it.id = items.length;
      items.push(it);
    };
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentElement;
        if (!p || !n.textContent.trim()) return NodeFilter.FILTER_REJECT;
        if (p.closest(IGNORE + ",textarea,select,option,title,desc,defs,clipPath,mask,marker,symbol,pattern,foreignObject style"))
          return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let skipped = { invisible: 0, disabled: 0, hiddenSymbol: 0 };
    while (walker.nextNode()) {
      const n = walker.currentNode;
      let el = n.parentElement;
      const svg = el instanceof SVGElement;
      if (svg) {
        el = el.closest("text") ? el : null;
        if (!el || seenSvg.has(el)) continue;
        seenSvg.add(el);
      }
      if (!visible(el)) {
        skipped.invisible++;
        continue;
      }
      if (disabled(el)) {
        skipped.disabled++;
        continue;
      }
      // A symbol glyph inside aria-hidden duplicates a cue given elsewhere
      // (a ring, an aria-label): decoration, not measured.
      const symbol = isSymbol(n.textContent);
      if (symbol && decorative(el)) {
        skipped.hiddenSymbol++;
        continue;
      }
      const s = cs(el);
      let rects;
      if (svg) rects = [svgRect(el, n)];
      else {
        const range = document.createRange();
        range.selectNodeContents(n);
        rects = [...range.getClientRects()];
      }
      rects = rects.filter((r) => r.width > 0.5 && r.height > 0.5);
      if (!rects.length) continue;
      const m = svg ? el.getScreenCTM() : null;
      const size = parseFloat(s.fontSize) * (m ? Math.hypot(m.a, m.b) : 1);
      if (size < 1) continue;
      const clipSrc = svg ? null : clipTextSource(el);
      const paint = svg ? s.fill : s.webkitTextFillColor && s.webkitTextFillColor !== s.color ? s.webkitTextFillColor : s.color;
      const colour = parseColor(paint);
      const gradientFill = svg && /^url\(/.test(s.fill);
      if (!clipSrc && !gradientFill && (!colour || colour[3] === 0)) continue;
      if (svg && Number(s.fillOpacity) === 0) continue;
      push({
        kind: svg ? "svg-text" : "text",
        el,
        node: n,
        text: snippet(n.textContent),
        size,
        weight: Number(s.fontWeight) || 400,
        colour: colour || [0, 0, 0, 1],
        alpha: (colour ? colour[3] : 1) * (svg ? Number(s.fillOpacity) : 1),
        gradient: !!clipSrc || gradientFill,
        clipSrc,
        symbol,
        rects,
      });
    }
    for (const el of root.querySelectorAll("input,textarea,select")) {
      if (ignored(el)) continue;
      if (el.localName === "input" && !TEXT_INPUT.test(el.type) && !/^(?:button|submit|reset)$/.test(el.type)) continue;
      if (!visible(el)) continue;
      if (disabled(el)) {
        skipped.disabled++;
        continue;
      }
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      const s = cs(el);
      let value = el.localName === "select" ? el.selectedOptions[0]?.textContent || "" : el.value;
      let kind = "value",
        colour = parseColor(s.color);
      if (!value.trim() && el.placeholder) {
        value = el.placeholder;
        kind = "placeholder";
        colour = parseColor(getComputedStyle(el, "::placeholder").color);
      }
      if (!value.trim() || !colour || colour[3] === 0) continue;
      const pl = parseFloat(s.paddingLeft) + el.clientLeft,
        pt = parseFloat(s.paddingTop) + el.clientTop;
      const inner = new DOMRect(r.left + pl, r.top + pt, Math.max(2, el.clientWidth - pl * 2 + el.clientLeft * 2), Math.max(2, el.clientHeight - pt * 2 + el.clientTop * 2));
      push({
        kind,
        el,
        text: snippet(value),
        size: parseFloat(s.fontSize),
        weight: Number(s.fontWeight) || 400,
        colour,
        alpha: colour[3],
        gradient: false,
        rects: [inner],
        box: { x: r.left, y: r.top + scrollY },
      });
    }
    return { count: items.length, skipped };
  }

  // Paint the layers below a run, bottom to top, with exact opacity groups.
  function paint(layers, text) {
    const html = document.documentElement,
      body = document.body;
    const hb = parseColor(cs(html).backgroundColor),
      bb = parseColor(cs(body).backgroundColor);
    const darkCanvas = /dark/.test(cs(html).colorScheme) && !/light/.test(cs(html).colorScheme);
    let base = darkCanvas ? [18, 18, 18, 1] : [255, 255, 255, 1];
    const propagated = hb && hb[3] > 0 ? html : bb && bb[3] > 0 ? body : null;
    if (propagated) base = over(premul(propagated === html ? hb : bb), premul(base));
    else base = premul(base);
    const stack = [{ el: null, opacity: 1, buf: base }];
    const close = () => {
      const f = stack.pop();
      const top = stack[stack.length - 1];
      top.buf = over(f.buf.map((v) => v * f.opacity), top.buf);
    };
    const all = text ? [...layers, text] : layers;
    for (const L of all) {
      while (stack.length > 1 && !L.groups.includes(stack[stack.length - 1].el)) close();
      for (const g of L.groups) if (!stack.some((s) => s.el === g)) stack.push({ el: g, opacity: Number(cs(g).opacity), buf: [0, 0, 0, 0] });
      if (L.el === propagated) continue;
      const top = stack[stack.length - 1];
      top.buf = over(L.colour, top.buf);
    }
    while (stack.length > 1) close();
    const b = stack[0].buf;
    return [b[0] / (b[3] || 1), b[1] / (b[3] || 1), b[2] / (b[3] || 1), 1];
  }
  const groupsOf = (el) => {
    const g = [];
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) if (Number(cs(n).opacity) < 1) g.unshift(n);
    return g;
  };
  const MEDIA = /^(img|svg|canvas|video|picture|iframe|object|embed)$/;
  function complexLayer(el) {
    const s = cs(el);
    if (s.backgroundImage !== "none") return "background-image";
    if (MEDIA.test(el.localName) || el instanceof SVGElement) return el.localName;
    if (s.backdropFilter && s.backdropFilter !== "none") return "backdrop-filter";
    if (s.mixBlendMode !== "normal") return "blend";
    if (s.filter !== "none" && parseColor(s.backgroundColor)?.[3] > 0) return "filter";
    for (const p of ["::before", "::after"]) {
      const ps = getComputedStyle(el, p);
      if (ps.content === "none" || ps.display === "none") continue;
      if (ps.backgroundImage !== "none" || (parseColor(ps.backgroundColor)?.[3] || 0) > 0) return "pseudo" + p;
    }
    return null;
  }
  // The part of the viewport where a run can be seen: the viewport cut by
  // every ancestor that clips (overflow other than visible, contain: paint).
  // A run inside a horizontal scroller is only seen inside the scroller.
  function clipRectOf(el) {
    let c = { x0: 0, y0: 0, x1: innerWidth, y1: innerHeight };
    for (let n = el.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
      const boxed = n instanceof HTMLElement || (n.localName === "svg" && !(n.parentElement instanceof SVGElement));
      if (!boxed) continue;
      const s = cs(n);
      if (s.overflowX !== "visible" || s.overflowY !== "visible" || /paint|strict|content/.test(s.contain)) {
        const b = n.getBoundingClientRect();
        const x0 = b.left + (n.clientLeft || 0),
          y0 = b.top + (n.clientTop || 0);
        const w = n.clientWidth || b.width,
          h = n.clientHeight || b.height;
        c = { x0: Math.max(c.x0, x0), y0: Math.max(c.y0, y0), x1: Math.min(c.x1, x0 + w), y1: Math.min(c.y1, y0 + h) };
      }
      if (s.position === "fixed") break;
    }
    return c;
  }
  const cut = (r, c) => {
    const x0 = Math.max(r.x, c.x0),
      y0 = Math.max(r.y, c.y0),
      x1 = Math.min(r.x + r.w, c.x1),
      y1 = Math.min(r.y + r.h, c.y1);
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  };
  function measureOne(it, theme) {
    const el = it.el;
    // Probe and sample only the part of the run that can be seen: a point
    // outside its clip box hits the ancestors, not what is behind the text.
    const clip = clipRectOf(el);
    const seen = it.rects.map((r) => cut({ x: r.x, y: r.y - scrollY, w: r.w, h: r.h }, clip)).filter((r) => r.w >= 2 && r.h >= 2);
    if (!seen.length) return { status: "hidden" };
    const pr = seen.find((r) => r.y + r.h / 2 >= 0 && r.y + r.h / 2 < innerHeight) || seen[0];
    const vy = pr.y + pr.h / 2,
      vx = pr.x + pr.w / 2;
    const points = [[vx, vy]];
    if (pr.w > 8) points.push([vx - pr.w / 4, vy], [vx + pr.w / 4, vy]);
    let S = null,
      hit = -1;
    for (const [x, y] of points) {
      if (x < 0 || x >= innerWidth || y < 0 || y >= innerHeight) continue;
      const s = document.elementsFromPoint(x, y);
      // The run's own box must answer. An ancestor answers only for a run
      // that hit testing skips (pointer-events: none); otherwise the point
      // is not on the run (it is clipped away or not rendered there).
      const passThrough = cs(el).pointerEvents === "none";
      const i = s.findIndex((n) => n === el || el.contains(n) || (passThrough && n.contains(el)));
      if (i < 0) continue;
      // Something unrelated with paint above the run covers it.
      const covered = s
        .slice(0, i)
        .some((n) => !n.contains(el) && !el.contains(n) && !ignored(n) && ((parseColor(cs(n).backgroundColor)?.[3] || 0) > 0.05 || MEDIA.test(n.localName)));
      if (covered) continue;
      S = s;
      hit = i;
      break;
    }
    if (!S) return { status: "unreached" };
    // Below the run: everything from the hit down, minus the run's own
    // descendants (they paint above its background, not under this text).
    const below = S.slice(hit).filter((n) => n === el || n.contains(el) || !el.contains(n)).filter((n) => !ignored(n));
    let complex = null,
      complexEl = null;
    if (it.kind === "svg-text") {
      complex = "svg";
      complexEl = el.closest("svg");
    }
    if (it.gradient) {
      complex = complex || "gradient-text";
      complexEl = complexEl || it.clipSrc;
    }
    const layers = [];
    for (const n of below.slice().reverse()) {
      if (n === document.documentElement || n === document.body) {
        // Their backgrounds are handled as the canvas; images still count.
        if (cs(n).backgroundImage !== "none" && !complex) {
          complex = "background-image";
          complexEl = n;
        }
        continue;
      }
      const why = n === el && MEDIA.test(n.localName) ? null : complexLayer(n);
      if (why && !(it.gradient && n === it.clipSrc && why === "background-image")) {
        if (!complex || why !== "svg") {
          complex = complex || why;
          complexEl = complexEl || n;
        }
      }
      const c = parseColor(cs(n).backgroundColor);
      if (c && c[3] > 0) layers.push({ el: n, colour: premul(c), groups: groupsOf(n) });
    }
    const required = it.symbol || it.size >= 24 - 0.01 || (it.size >= 18.66 - 0.01 && it.weight >= 700) ? 3 : 4.5;
    const opacity = it.kind === "svg-text" ? opacityChain(el) : opacityChain(el);
    if (complex) {
      // Pixels decide. Hand back what Node needs to sample.
      const vr = seen;
      const top = layers[layers.length - 1];
      return {
        status: "pixels",
        id: it.id,
        rects: vr,
        fg: it.colour.slice(0, 3),
        alpha: it.alpha * (it.kind === "svg-text" ? opacityChain(el) : opacity),
        gradient: it.gradient,
        size: it.size,
        required,
        complex,
        bgSource: (complexEl ? (complex === "svg" ? "svg:" + (el.closest("[data-diagram]")?.getAttribute("data-diagram") || sig(complexEl)) : complex + ":" + layerSource(complexEl, theme)) : complex),
        topLayer: top ? layerSource(top.el, theme) : "canvas",
      };
    }
    const groups = groupsOf(el);
    const textLayer = { el: null, colour: premul(it.colour, it.kind === "svg-text" ? it.alpha / (it.colour[3] || 1) : 1), groups };
    const bg = paint(layers, null);
    const fg = paint(layers, textLayer);
    const r = ratio(fg, bg);
    const top = layers[layers.length - 1];
    return {
      status: "css",
      id: it.id,
      ratio: r,
      required,
      fgFinal: fg,
      bg,
      bgSource: top ? layerSource(top.el, theme) : "canvas",
    };
  }
  // Finding kinds: "contrast" (a failure), "placeholder" (an input hint, an
  // advisory: the input has its own label), "overlap" (the text fails only
  // where it crosses a line, wire or node; it passes on its own background).
  function finding(it, res, theme) {
    const kind = it.kind === "placeholder" ? "placeholder" : res.overlap ? "overlap" : "contrast";
    return {
      id: it.id,
      kind,
      textKind: it.kind,
      text: it.text,
      ratio: Math.round(res.ratio * 100) / 100,
      required: res.required,
      ...(it.symbol ? { symbol: true } : {}),
      ...(res.overlap
        ? { ratioOwn: Math.round(res.overlap.ratio * 100) / 100, backgroundOwn: hex(res.overlap.bg) }
        : {}),
      foreground: hex(it.colour.slice(0, 3)) + (it.alpha < 0.999 ? "@" + Math.round(it.alpha * 100) / 100 : ""),
      foregroundFinal: res.fgFinal ? hex(res.fgFinal) : res.fgPixel ? hex(res.fgPixel) : null,
      background: hex(res.bg),
      fromPixels: res.status === "pixels",
      complex: res.complex || null,
      fontSize: Math.round(it.size * 100) / 100,
      fontWeight: it.weight,
      fgSource: fgSource(it.el, theme, it.kind === "svg-text"),
      bgSource: res.bgSource,
      rect: (() => {
        const r = it.rects[0];
        return { x: Math.round(r.x + scrollX), y: Math.round(r.y), width: Math.round(r.w), height: Math.round(r.h) };
      })(),
      viewRect: (() => {
        const r = it.el.getBoundingClientRect();
        const q = it.rects[0];
        return { x: q.x, y: q.y - scrollY, width: q.w, height: q.h, ex: r.left, ey: r.top, ew: r.width, eh: r.height };
      })(),
      ...describe(it.el),
      selftestCase: it.el.closest("[data-sweep-selftest]")?.getAttribute("data-sweep-selftest") || null,
    };
  }
  function refresh(it) {
    let rects;
    if (it.kind === "text") {
      const range = document.createRange();
      range.selectNodeContents(it.node);
      rects = [...range.getClientRects()];
    } else if (it.kind === "svg-text") rects = [svgRect(it.el, it.node)];
    else {
      const r = it.el.getBoundingClientRect();
      const q = it.rects[0];
      const dx = q.x - (it.box ? it.box.x : q.x),
        dy = q.y - (it.box ? it.box.y : q.y);
      rects = [new DOMRect(r.left + dx, r.top + dy, q.w, q.h)];
    }
    rects = rects.filter((r) => r.width > 0.5 && r.height > 0.5);
    if (!rects.length) return false;
    const r = rects.find((q) => q.left + q.width / 2 >= 0 && q.left + q.width / 2 < innerWidth) || rects[0];
    it.probe = { x: r.left + r.width / 2, y: r.top + r.height / 2 + scrollY, w: r.width, h: r.height };
    it.rects = rects.map((q) => ({ x: q.left, y: q.top + scrollY, w: q.width, h: q.height }));
    return true;
  }
  function measureStep(opts) {
    reset();
    const top = scrollY,
      bottom = scrollY + innerHeight;
    const out = { failures: [], pixels: [], measured: 0, unreached: 0, hidden: 0, passed: 0 };
    for (const it of items) {
      if (it.done) continue;
      if (it.probe.x < 0 || it.probe.x >= innerWidth) {
        if (opts.final) it.done = true;
        continue;
      }
      const inView = it.probe.y >= top + 2 && it.probe.y <= bottom - 2;
      if (!inView && !opts.final) continue;
      if (!inView) {
        it.done = true;
        out.unreached++;
        continue;
      }
      if (!it.el.isConnected || (it.node && !it.node.isConnected)) {
        it.done = true;
        continue;
      }
      // Layout may have moved since collection: re-read the live boxes.
      if (!refresh(it)) {
        it.done = true;
        continue;
      }
      if (it.probe.y < top + 2 || it.probe.y > bottom - 2 || it.probe.x < 0 || it.probe.x >= innerWidth) continue;
      const res = measureOne(it, opts.theme);
      if (res.status === "hidden") {
        // Cut away by a clip box (scrolled out of a scroller): not seen here.
        it.done = true;
        out.hidden++;
        continue;
      }
      if (res.status === "unreached") {
        if (opts.final || opts.lastChance) {
          it.done = true;
          out.unreached++;
        }
        continue;
      }
      it.done = true;
      out.measured++;
      if (res.status === "pixels") out.pixels.push(res);
      else if (res.ratio < res.required) out.failures.push(finding(it, res, opts.theme));
      else out.passed++;
    }
    return out;
  }
  function describePixels(list, theme) {
    reset();
    return list.map((p) => {
      const it = items[p.id];
      return finding(it, { ...p, status: "pixels" }, theme);
    });
  }
  function remaining() {
    return items.filter((it) => !it.done).length;
  }
  function markFloats(on) {
    for (const e of document.querySelectorAll("[data-sweep-float]")) e.removeAttribute("data-sweep-float");
    if (!on) return 0;
    let n = 0;
    for (const e of document.querySelectorAll("body *")) {
      if (ignored(e)) continue;
      const p = getComputedStyle(e).position;
      if (p === "fixed" || p === "sticky") {
        e.setAttribute("data-sweep-float", "");
        n++;
      }
    }
    return n;
  }
  function markClipText() {
    let n = 0;
    for (const it of items) if (it.clipSrc && !it.clipSrc.hasAttribute("data-sweep-cliptext")) {
      it.clipSrc.setAttribute("data-sweep-cliptext", "");
      n++;
    }
    return n;
  }
  window.__sweep = { overflow, collectTexts, measureStep, describePixels, remaining, markFloats, markClipText, svgRect };
  return true;
}

module.exports = { installSweep };
