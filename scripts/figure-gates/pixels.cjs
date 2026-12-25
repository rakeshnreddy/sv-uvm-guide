"use strict";

const sharp = require("sharp");
const { slow } = require("./slow.cjs");
const DPR = 2;
const linear = Array.from({ length: 256 }, (_, v) =>
  v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4,
);
const lum = (r, g, b) =>
  0.2126 * linear[Math.round(r)] +
  0.7152 * linear[Math.round(g)] +
  0.0722 * linear[Math.round(b)];
const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

// True for each text whose glyph boxes meet the box of a strike-through mark
// (an element with data-fig-strike). A struck glyph is measured against the
// surface under the strike, not against the strike itself: the strike is
// drawn across the glyph on purpose (as G12 already allows).
function struckTexts(texts, strikes) {
  return texts.map((t) =>
    t.rects.some(([x, y, w, h]) =>
      strikes.some(([sx, sy, sw, sh]) => x < sx + sw && sx < x + w && y < sy + sh && sy < y + h),
    ),
  );
}
// Only a thin strike counts as one: a rect whose smaller side (its own width
// and height attributes, not its rotated box) is at most 3 units, or a line
// whose stroke width is at most 3 units. Any other element that carries
// data-fig-strike is paint like any other, and text over it is measured
// against it.
const STRIKE_MAX = 3;
function thinStrike({ tag, width, height, strokeWidth }) {
  if (tag === "rect")
    return Math.min(width, height) > 0 && Math.min(width, height) <= STRIKE_MAX;
  if (tag === "line") return strokeWidth > 0 && strokeWidth <= STRIKE_MAX;
  return false;
}
// The thin strikes' boxes, the CSS that hides them for the surface capture,
// and the labels of the marked elements that are not thin.
function splitStrikes(strikes) {
  const thin = strikes.filter(thinStrike);
  return {
    boxes: thin.map((s) => s.box),
    hide: thin.length
      ? thin.map((s) => `[data-gate-strike="${s.index}"]`).join(",") +
        "{visibility:hidden!important}"
      : "",
    thick: strikes.filter((s) => !thinStrike(s)).map((s) => s.label),
  };
}
// The contrast of a mark at one sample point (CSS px): the strongest
// difference between the page and the page with that mark hidden, within two
// device pixels of the point.
function markContrast(actual, bg, w, h, x, y) {
  const l = (buf, k) => lum(buf[k], buf[k + 1], buf[k + 2]);
  let best = 1;
  for (let dy = -2; dy <= 2; dy++)
    for (let dx = -2; dx <= 2; dx++) {
      const xx = Math.round(x * DPR) + dx,
        yy = Math.round(y * DPR) + dy;
      if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
      const k = 3 * (yy * w + xx);
      best = Math.max(best, contrast(l(actual, k), l(bg, k)));
    }
  return best;
}
// The contrast of one text's ink against a background capture (the page with
// text hidden), over the pixels of its glyph boxes. Pixels that match an
// antialiased blend of the ink decide; with none, the lowest pixel does.
function textContrast(t, rects, actual, bg, w, h) {
  const pixel = (x, y) => 3 * (Math.round(y) * w + Math.round(x));
  const a = (t.opacity * t.rgba[3]) / 255;
  let fallback = Infinity,
    painted = Infinity;
  for (const [rx, ry, rw, rh] of rects) {
    for (let y = Math.max(0, Math.ceil(ry * DPR)); y < Math.min(h, (ry + rh) * DPR); y++)
      for (let x = Math.max(0, Math.ceil(rx * DPR)); x < Math.min(w, (rx + rw) * DPR); x++) {
        const k = pixel(x, y);
        const ink = t.rgba.slice(0, 3).map((v, j) => a * v + (1 - a) * bg[k + j]);
        const cr = contrast(lum(bg[k], bg[k + 1], bg[k + 2]), lum(...ink));
        fallback = Math.min(fallback, cr);
        // A bounding box also contains neighbouring rules and glyphs.
        // Match the pixel to an antialiased blend of this label's ink.
        const delta = ink.map((value, j) => value - bg[k + j]);
        const change = delta.map((_, j) => actual[k + j] - bg[k + j]);
        const norm = delta.reduce((sum, value) => sum + value * value, 0);
        const cover = change.reduce((sum, value, j) => sum + value * delta[j], 0) / norm;
        if (
          cover > 0.35 &&
          cover < 1.12 &&
          change.every((value, j) => Math.abs(value - cover * delta[j]) < 5)
        )
          painted = Math.min(painted, cr);
      }
  }
  return Number.isFinite(painted) ? painted : fallback;
}

function visibleRect(rect, clipBoxes = []) {
  if (!rect) return null;
  let left = rect.x;
  let top = rect.y;
  let right = rect.x + rect.width;
  let bottom = rect.y + rect.height;
  if (!(right > left && bottom > top)) return null;
  for (const clip of clipBoxes) {
    if (clip.clipX !== false) {
      left = Math.max(left, clip.x);
      right = Math.min(right, clip.x + clip.width);
    }
    if (clip.clipY !== false) {
      top = Math.max(top, clip.y);
      bottom = Math.min(bottom, clip.y + clip.height);
    }
    if (!(right > left && bottom > top)) return null;
  }
  return { x: left, y: top, width: right - left, height: bottom - top };
}
function isTrimmed(base, clipped) {
  if (!clipped) return true;
  return (
    clipped.x > base.x + 1e-6 ||
    clipped.y > base.y + 1e-6 ||
    clipped.x + clipped.width < base.x + base.width - 1e-6 ||
    clipped.y + clipped.height < base.y + base.height - 1e-6
  );
}
function pointVisible(x, y, clips) {
  return clips.every(
    (clip) =>
      (clip.clipX === false || (x >= clip.x && x <= clip.x + clip.width)) &&
      (clip.clipY === false || (y >= clip.y && y <= clip.y + clip.height)),
  );
}
function clipText(t) {
  const clips = t.clips || [];
  if (!clips.length) return { rects: t.rects, trimmed: false };
  const rects = [];
  let trimmed = false;
  for (const [x, y, width, height] of t.rects) {
    const base = { x, y, width, height };
    const clipped = visibleRect(base, clips);
    if (isTrimmed(base, clipped)) trimmed = true;
    if (clipped) rects.push([clipped.x, clipped.y, clipped.width, clipped.height]);
  }
  return { rects, trimmed };
}
function clipMark(m) {
  const clips = m.clips || [];
  if (!clips.length || !m.rect) return { pts: m.pts, trimmed: false };
  const base = { x: m.rect[0], y: m.rect[1], width: m.rect[2], height: m.rect[3] };
  const clipped = visibleRect(base, clips);
  if (!clipped) return { pts: [], trimmed: true };
  if (!isTrimmed(base, clipped)) return { pts: m.pts, trimmed: false };
  if (m.kind === "css-solid") {
    const pts = [];
    const y = clipped.y + clipped.height / 2;
    for (let k = 2; k <= 8; k++) pts.push([clipped.x + (clipped.width * k) / 10, y]);
    return { pts, trimmed: true };
  }
  if (m.kind === "css-border" && m.borders) {
    const pts = [];
    const topY = base.y + m.borders.top / 2;
    const leftX = base.x + m.borders.left / 2;
    const bottomY = base.y + base.height - m.borders.bottom / 2;
    const rightX = base.x + base.width - m.borders.right / 2;
    const showTop = m.borders.top > 0 && topY >= clipped.y && topY <= clipped.y + clipped.height;
    const showLeft = m.borders.left > 0 && leftX >= clipped.x && leftX <= clipped.x + clipped.width;
    const showBottom = m.borders.bottom > 0 && bottomY >= clipped.y && bottomY <= clipped.y + clipped.height;
    const showRight = m.borders.right > 0 && rightX >= clipped.x && rightX <= clipped.x + clipped.width;
    for (let k = 2; k <= 8; k++) {
      const x = clipped.x + (clipped.width * k) / 10;
      const y = clipped.y + (clipped.height * k) / 10;
      if (showTop) pts.push([x, topY]);
      if (showLeft) pts.push([leftX, y]);
      if (showBottom) pts.push([x, bottomY]);
      if (showRight) pts.push([rightX, y]);
    }
    return { pts, trimmed: true };
  }
  return { pts: m.pts.filter(([x, y]) => pointVisible(x, y, clips)), trimmed: true };
}

// Run inside the page. Retain glyph bounds, actual CTM and per-element sample
// points. The two swatches of a legend are two marks even if their CSS matches.
function collectRegions(rows) {
  const regions = [];
  document
    .querySelectorAll("[data-gate-region]")
    .forEach((e) => e.removeAttribute("data-gate-region"));
  for (const [index, row] of rows.entries()) {
    if (row.domIndex == null || row.controlOnly) continue;
    const root = document.querySelector(`[data-gate-item="${row.domIndex}"]`);
    const regionsForRow = [];
    // An HTML picture (a lesson figure with no svg) is read for its focal
    // part only: its focal outline is a CSS border measured against what is
    // under it. Its words and other paint are not sampled here.
    let pictureOnly = false;
    if (!root.matches("[data-mdx-interactive]")) {
      if (root.matches("svg,[data-diagram]")) regionsForRow.push(root);
      else if (root.querySelector("svg")) regionsForRow.push(...root.querySelectorAll("svg"));
      else if (root.querySelector("[data-fig-focus]:not([data-fig-focus=false])")) {
        regionsForRow.push(root);
        pictureOnly = true;
      }
    } else {
      for (const el of root.querySelectorAll(
        "figure,svg,.fig-stage,.fig-titlebar,.fig-legend,.fig-chip,[aria-roledescription=slide],ol,table,[role=img],[class*='fig-'],[style*='--fig-']",
      )) {
        if (
          (el.closest("svg") && el.tagName !== "svg") ||
          el.closest("button,input,pre,code,fieldset,[role=tablist]") ||
          el.matches(".lucide,.fig-panel:not(figure)")
        )
          continue;
        if (
          el.matches("ol,table") &&
          !el.querySelector("[class*='fig-'],[style*='--fig-']")
        )
          continue;
        if (
          el.matches("figure") &&
          !el.querySelector("svg,[class*='fig-'],[style*='--fig-']")
        )
          continue;
        // A labelled HTML plate/trace can have its label beside the paint.
        let block =
          el.matches("span,div") && !el.textContent.trim()
            ? el.parentElement
            : el;
        // A trace or arrowhead may deliberately extend below the label box.
        const painted = el.getBoundingClientRect();
        while (block !== root && block.parentElement !== root) {
          const b = block.getBoundingClientRect();
          if (
            painted.top >= b.top &&
            painted.bottom <= b.bottom &&
            painted.left >= b.left &&
            painted.right <= b.right
          )
            break;
          block = block.parentElement;
        }
        if (regionsForRow.some((r) => r.contains(block))) continue;
        regionsForRow.push(block);
      }
    }
    for (const region of regionsForRow.filter(
      (r, i, list) => !list.some((s, j) => i !== j && s !== r && s.contains(r)),
    )) {
      for (const chip of region.querySelectorAll(".fig-chip")) {
        const rect = chip.getBoundingClientRect();
        if (
          !rect.width ||
          !rect.height ||
          getComputedStyle(chip).visibility !== "visible"
        )
          continue;
        chip.setAttribute("data-gate-region", String(regions.length));
        regions.push({
          id: regions.length,
          index,
          line: row.line,
          name: row.name,
          kit: !!chip.closest("[data-figure-kit],[data-diagram]"),
        });
      }
      const rect = region.getBoundingClientRect();
      if (
        !rect.width ||
        !rect.height ||
        getComputedStyle(region).visibility !== "visible"
      )
        continue;
      const id = regions.length;
      region.setAttribute("data-gate-region", String(id));
      regions.push({
        id,
        index,
        line: row.line,
        kit: ["architecture", "sequence", "timing"].includes(row.key),
        name: row.name,
        ...(pictureOnly ? { focusOnly: true } : {}),
      });
    }
  }
  return regions;
}
function readInk(root, focusOnly) {
  const rect = root.getBoundingClientRect();
  // Playwright encloses the element's document rect in whole CSS pixels.
  const box = {
    x: Math.floor(rect.x + scrollX) - scrollX,
    y: Math.floor(rect.y + scrollY) - scrollY,
  };
  const texts = [],
    marks = [];
  const cssColor = (value) => {
    const ctx = document
      .createElement("canvas")
      .getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    return Array.from(ctx.getImageData(0, 0, 1, 1).data);
  };
  const visible = (e) => {
    if (e.closest("defs,marker,pattern,clipPath,mask,.sr-only,[hidden]"))
      return false;
    for (let el = e; el; el = el.parentElement) {
      const c = getComputedStyle(el);
      if (
        c.display === "none" ||
        c.visibility === "hidden" ||
        Number(c.opacity) === 0 ||
        el.classList.contains("invisible")
      )
        return false;
      if (el === root) break;
    }
    return true;
  };
  function alpha(e) {
    let a = 1;
    for (let n = e; n; n = n.parentElement)
      a *= Number(getComputedStyle(n).opacity);
    return a;
  }
  const stop = root.closest("[data-gate-item]") || root;
  const clipCache = new Map();
  const ownClip = (el) => {
    if (clipCache.has(el)) return clipCache.get(el);
    const cs = getComputedStyle(el);
    const clipX = cs.overflowX !== "visible";
    const clipY = cs.overflowY !== "visible";
    if (
      (!clipX && !clipY) ||
      cs.display === "contents" ||
      (cs.display === "inline" && !(el instanceof SVGElement))
    ) {
      clipCache.set(el, null);
      return null;
    }
    const r = el.getBoundingClientRect();
    const bl = parseFloat(cs.borderLeftWidth) || 0;
    const br = parseFloat(cs.borderRightWidth) || 0;
    const bt = parseFloat(cs.borderTopWidth) || 0;
    const bb = parseFloat(cs.borderBottomWidth) || 0;
    let sbRight = 0;
    let sbBottom = 0;
    if (el instanceof HTMLElement && el.offsetWidth > 0 && el.offsetHeight > 0) {
      const sx = r.width / el.offsetWidth;
      const sy = r.height / el.offsetHeight;
      const rawSbX = el.offsetWidth - el.clientWidth - bl - br;
      const rawSbY = el.offsetHeight - el.clientHeight - bt - bb;
      if (rawSbX >= 2) sbRight = rawSbX * sx;
      if (rawSbY >= 2) sbBottom = rawSbY * sy;
    }
    const left = r.left + bl;
    const top = r.top + bt;
    const right = Math.max(left, r.right - br - sbRight);
    const bottom = Math.max(top, r.bottom - bb - sbBottom);
    const clip = {
      x: left - box.x,
      y: top - box.y,
      width: right - left,
      height: bottom - top,
      clipX,
      clipY,
    };
    clipCache.set(el, clip);
    return clip;
  };
  // An absolutely positioned box is clipped only by overflow boxes at or above its containing block (the
  // nearest positioned or transformed ancestor), a fixed one only by a transformed ancestor: an overflow box
  // between such a box and its containing block does not hide it, so its samples stay measured.
  const formsBlock = (cs, fixed) =>
    (!fixed && cs.position !== "static") ||
    cs.transform !== "none" ||
    cs.filter !== "none" ||
    /paint|layout|strict|content/.test(cs.contain || "");
  const clipBoxesFor = (e) => {
    if (!e || e === stop) return [];
    const clips = [];
    let pos = getComputedStyle(e).position;
    for (let el = e.parentElement; el; el = el.parentElement) {
      const cs = getComputedStyle(el);
      const skip =
        (pos === "absolute" && !formsBlock(cs, false)) || (pos === "fixed" && !formsBlock(cs, true));
      if (!skip) {
        const clip = ownClip(el);
        if (clip) clips.push(clip);
        pos = cs.position;
      }
      if (el === stop) break;
    }
    return clips;
  };
  const tree = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (!focusOnly && tree.nextNode()) {
    const n = tree.currentNode,
      e = n.parentElement,
      s = n.textContent.trim();
    if (
      !s ||
      !visible(e) ||
      e.closest("[data-gate-region]") !== root ||
      e.closest(
        "title,desc,style,script,option,:disabled,[aria-disabled=true],[data-taken=false],button,input,fieldset,[role=tablist]",
      )
    )
      continue;
    const svg = e instanceof SVGElement;
    if (svg && !e.closest("text")) continue;
    if (e.closest("[data-gate-region]") !== root) continue;
    // Monaco keeps rows in the DOM that the learner cannot see: rows scrolled
    // past the editor's edge and rows under its sticky-scroll header. Their
    // pixels are other rows' pixels, so they are left out, not measured.
    // A row cut by the editor's edge is measured only inside the edge.
    const editor = e.closest(".monaco-editor");
    const guard = editor?.querySelector(".overflow-guard")?.getBoundingClientRect();
    if (editor) {
      const r = e.getBoundingClientRect();
      if (guard && (r.bottom <= guard.top + 1 || r.top >= guard.bottom - 1)) continue;
      if (!e.closest(".sticky-widget") && [...editor.querySelectorAll(".sticky-widget")].some((w) => {
        const b = w.getBoundingClientRect();
        return b.height > 0 && r.top < b.bottom - 1 && r.bottom > b.top + 1;
      })) continue;
    }
    const c = getComputedStyle(e);
    const range = new Range();
    range.selectNodeContents(n);
    const borderBox = e.getBoundingClientRect();
    const inset = (side) => parseFloat(c[`border${side}Width`]) || 0;
    const rects = [...range.getClientRects()]
      .map((r) => {
        if (svg) return r;
        const left = Math.max(r.x, borderBox.left + inset("Left"), guard ? guard.left : -Infinity);
        const top = Math.max(r.y, borderBox.top + inset("Top"), guard ? guard.top : -Infinity);
        const right = Math.min(r.right, borderBox.right - inset("Right"), guard ? guard.right : Infinity);
        const bottom = Math.min(r.bottom, borderBox.bottom - inset("Bottom"), guard ? guard.bottom : Infinity);
        return { x: left, y: top, width: right - left, height: bottom - top };
      })
      .filter((r) => r.width > 0 && r.height > 0);
    if (!rects.length) continue;
    const m = svg ? e.getScreenCTM() : null;
    const rgba = cssColor(svg ? c.fill : c.color);
    if (!rgba[3] || (svg && Number(c.fillOpacity) === 0)) continue;
    e.setAttribute("data-gate-text", "");
    texts.push({
      s,
      kit: !!e.closest("[data-figure-kit]"),
      rgba,
      opacity: alpha(e) * (svg ? Number(c.fillOpacity) : 1),
      size: parseFloat(c.fontSize) * (m ? Math.hypot(m.c, m.d) : 1),
      rects: rects.map((r) => [r.x - box.x, r.y - box.y, r.width, r.height]),
      clips: clipBoxesFor(e),
    });
  }
  const strikes = [];
  for (const e of root.querySelectorAll("[data-fig-strike]")) {
    if (!visible(e) || e.closest("[data-gate-region]") !== root) continue;
    const r = e.getBoundingClientRect();
    if (!(r.width > 0 || r.height > 0)) continue;
    const tag = e.tagName.toLowerCase();
    const length = (name) => {
      const v = e[name]?.baseVal?.value;
      return Number.isFinite(v) ? v : parseFloat(e.getAttribute(name)) || 0;
    };
    e.setAttribute("data-gate-strike", String(strikes.length));
    strikes.push({
      index: strikes.length,
      box: [r.x - box.x - 1, r.y - box.y - 1, r.width + 2, r.height + 2],
      tag,
      width: tag === "rect" ? length("width") : 0,
      height: tag === "rect" ? length("height") : 0,
      strokeWidth: parseFloat(getComputedStyle(e).strokeWidth) || 0,
      label: [tag, e.getAttribute("class") || ""].join(" ").trim(),
    });
  }
  const layers = [];
  const faceSelector =
    "polygon.fig-face-top,polygon.fig-face-left,polygon.fig-face-right";
  const seenSolids = new Set();
  for (const e of [root, ...root.querySelectorAll("*")]) {
    const focal = !!e.closest("[data-fig-focus]:not([data-fig-focus=false])");
    if (
      (focusOnly && !focal) ||
      !visible(e) ||
      e.closest("[data-gate-region]") !== root ||
      e.closest(
        ".fig-fx,defs,marker,pattern,clipPath,mask,.lucide,button,input,fieldset,[role=tablist]",
      )
    )
      continue;
    const c = getComputedStyle(e);
    let rect = e.getBoundingClientRect();
    let markEl = e;
    let borders = null;
    let markRect = [rect.x - box.x, rect.y - box.y, rect.width, rect.height];
    const cls = e.getAttribute("class") || "";
    let pts = [],
      kind,
      members = [e];
    const kitElement = e.closest("[data-figure-kit],[data-diagram]");
    if (e.matches("polygon") && seenSolids.has(e.parentElement)) continue;
    if (e.matches(faceSelector) && !kitElement) {
      const parent = e.parentElement;
      members = [
        ...parent.querySelectorAll(`:scope > :is(${faceSelector})`),
      ].filter(visible);
      if (seenSolids.has(parent)) continue;
      seenSolids.add(parent);
      // Only the silhouette has exterior pixels. Internal seams are shading.
      const faces = members.map((face) => ({
        face,
        screen: face.getScreenCTM(),
        inverse: face.getScreenCTM().inverse(),
      }));
      const inside = (p) =>
        faces.some(({ face, inverse }) =>
          face.isPointInFill(p.matrixTransform(inverse)),
        );
      for (const { face, screen } of faces) {
        const length = face.getTotalLength();
        for (let n = 1; n < 96; n++) {
          const distance = (length * n) / 96;
          const p = face.getPointAtLength(distance).matrixTransform(screen);
          const q = face
            .getPointAtLength(distance + 0.04)
            .matrixTransform(screen);
          const norm = Math.hypot(q.x - p.x, q.y - p.y);
          if (!norm) continue;
          const dx = (q.y - p.y) / norm,
            dy = (p.x - q.x) / norm;
          if (
            inside(new DOMPoint(p.x + dx, p.y + dy)) &&
            inside(new DOMPoint(p.x - dx, p.y - dy))
          )
            continue;
          pts.push([p.x - box.x, p.y - box.y]);
        }
      }
      members.push(
        ...parent.querySelectorAll(
          ':scope > polygon.fill-card, :scope > polygon[fill^="url(#"]',
        ),
      );
      kind = "solid-outline";
      rect = parent.getBoundingClientRect();
      markEl = parent;
      markRect = [rect.x - box.x, rect.y - box.y, rect.width, rect.height];
    } else if (e instanceof SVGGeometryElement) {
      // DESIGN section 14 explicitly classifies label-pill outlines and
      // non-cursor edge guides as decoration. Their text is measured above.
      const kit = e.closest("[data-diagram]");
      const labelPill =
        kit &&
        e.localName === "rect" &&
        e.parentElement.parentElement.querySelector(":scope > polyline") &&
        e.parentElement.querySelector(":scope > text");
      const guide =
        kit &&
        e.localName === "line" &&
        e.classList.contains("stroke-muted-foreground/25");
      if (labelPill || guide || (!kitElement && e.matches(".fig-band")))
        continue;
      const paintServer = e.getAttribute("fill")?.match(/^url\(#(.+)\)$/);
      const hatch =
        paintServer &&
        document.getElementById(paintServer[1])?.localName === "pattern";
      const stroke =
        c.stroke !== "none" &&
        parseFloat(c.strokeWidth) > 0 &&
        parseFloat(c.strokeOpacity) > 0;
      const solid =
        (e.classList.contains("fig-solid") && !stroke) ||
        (!stroke &&
          c.fill !== "none" &&
          /(fill-fig-)/.test(cls) &&
          !/(-fill|-body)\b/.test(cls));
      if (!stroke && !solid && !hatch) continue;
      const m = e.getScreenCTM(),
        b = e.getBBox(),
        len = e.getTotalLength();
      if (!len) continue;
      if (solid || hatch) {
        kind = hatch ? "hatch" : "solid";
        const subdivisions = hatch ? 16 : 5;
        for (let x = 1; x <= subdivisions; x++)
          for (let y = 1; y <= subdivisions; y++) {
            const p = new DOMPoint(
              b.x + (b.width * x) / (subdivisions + 1),
              b.y + (b.height * y) / (subdivisions + 1),
            );
            if (e.isPointInFill(p)) pts.push(p);
          }
      }
      if (!pts.length) {
        kind = "stroke";
        const count = Math.min(420, Math.max(16, Math.ceil(len / 1.5)));
        for (let i = 0; i < count; i++)
          pts.push(e.getPointAtLength(((i + 0.5) * len) / count));
      }
      pts = pts.map((p) => {
        const q = p.matrixTransform(m);
        return [q.x - box.x, q.y - box.y];
      });
      if (!rect.width || !rect.height) {
        const sw = parseFloat(c.strokeWidth) || 1;
        if (!rect.width) {
          const padX = Math.max(0.5, (sw * (m ? Math.hypot(m.a, m.b) : 1)) / 2);
          markRect[0] -= padX;
          markRect[2] = padX * 2;
        }
        if (!rect.height) {
          const padY = Math.max(0.5, (sw * (m ? Math.hypot(m.c, m.d) : 1)) / 2);
          markRect[1] -= padY;
          markRect[3] = padY * 2;
        }
      }
    } else {
      if (!rect.width || !rect.height) continue;
      if (!kitElement && /--fig-well|fig-well/.test(cls)) continue;
      const border = /border-(?:[lrtb]-)?fig-|border[^ ]*--fig-/.test(cls);
      const solid =
        (/bg-fig-(?!\w+-(?:body|fill))/.test(cls) && !e.textContent.trim()) ||
        e.matches(".fig-solid");
      if (!border && !solid) continue;
      kind = solid ? "css-solid" : "css-border";
      if (!solid) {
        borders = {
          top: parseFloat(c.borderTopWidth) || 0,
          left: parseFloat(c.borderLeftWidth) || 0,
          bottom: parseFloat(c.borderBottomWidth) || 0,
          right: parseFloat(c.borderRightWidth) || 0,
        };
      }
      for (let k = 2; k <= 8; k++) {
        const x = rect.x + (rect.width * k) / 10 - box.x,
          y = rect.y + (rect.height * k) / 10 - box.y;
        if (solid) pts.push([x, rect.y + rect.height / 2 - box.y]);
        else {
          if (parseFloat(c.borderTopWidth))
            pts.push([x, rect.y + parseFloat(c.borderTopWidth) / 2 - box.y]);
          if (parseFloat(c.borderLeftWidth))
            pts.push([rect.x + parseFloat(c.borderLeftWidth) / 2 - box.x, y]);
          if (parseFloat(c.borderBottomWidth))
            pts.push([
              x,
              rect.bottom - parseFloat(c.borderBottomWidth) / 2 - box.y,
            ]);
          if (parseFloat(c.borderRightWidth))
            pts.push([
              rect.right - parseFloat(c.borderRightWidth) / 2 - box.x,
              y,
            ]);
        }
      }
    }
    if (!pts.length) continue;
    // Hide disjoint marks together. The background photograph must retain
    // every overlapping object, especially the plate underneath a hatch.
    const bounds = [
      rect.left - 3,
      rect.top - 3,
      rect.right + 3,
      rect.bottom + 3,
    ];
    let layer = layers.findIndex((group) =>
      group.every(
        ([l, t, r, b]) =>
          r < bounds[0] || b < bounds[1] || l > bounds[2] || t > bounds[3],
      ),
    );
    if (layer < 0) {
      layer = layers.length;
      layers.push([]);
    }
    layers[layer].push(bounds);
    for (const member of members) {
      member.setAttribute("data-gate-layer", String(layer));
      member.setAttribute("data-gate-mark", kind);
    }
    marks.push({
      kind,
      layer,
      kit: !!kitElement,
      focal: /outline|stroke|css-border/.test(kind) && focal,
      label: [e.tagName, cls, e.getAttribute("data-testid")]
        .filter(Boolean)
        .join(" "),
      pts,
      rect: markRect,
      borders,
      clips: clipBoxesFor(markEl),
    });
  }
  return { texts, marks, strikes };
}
const hiddenText =
  "[data-gate-text]{-webkit-text-fill-color:transparent!important;text-shadow:none!important} svg [data-gate-text]{fill:transparent!important;stroke:transparent!important}";
const hiddenMark =
  "[data-gate-mark=stroke]{stroke:transparent!important}[data-gate-mark=solid-outline],[data-gate-mark=solid]{stroke:transparent!important;fill:transparent!important}[data-gate-mark=hatch]{fill:transparent!important}[data-gate-mark=css-solid]{background:transparent!important}[data-gate-mark=css-border]{border-color:transparent!important}";

async function sampleRegion(locator, focusOnly) {
  await locator.scrollIntoViewIfNeeded();
  const data = await locator.evaluate(readInk, focusOnly);
  if (!data.texts.length && !data.marks.length) return { texts: [], marks: [], thickStrikes: [] };
  // Screenshots of the same element have identical origin even far below the
  // fold. Scroll wide kit stages to include both ends of the actual drawing.
  const scrollers = locator.locator(".fig-stage");
  const scroll = await scrollers.evaluateAll((es) =>
    es
      .filter((e) => e.scrollWidth > e.clientWidth + 1)
      .map((e) => ({
        max: e.scrollWidth - e.clientWidth,
        step: e.clientWidth,
      })),
  );
  const max = Math.max(0, ...scroll.map((e) => e.max));
  const step = Math.max(1, Math.min(...scroll.map((e) => e.step)));
  const offsets = [0];
  while (offsets.at(-1) < max)
    offsets.push(Math.min(max, offsets.at(-1) + step));
  const tr = data.texts.map(() => Infinity),
    mr = data.marks.map(() => []),
    textTrimmed = data.texts.map(() => false),
    markTrimmed = data.marks.map(() => false);
  const thickStrikes = new Set();
  for (const offset of offsets) {
    await scrollers.evaluateAll(
      (es, x) =>
        es.forEach((e) => {
          e.scrollLeft = x;
        }),
      offset,
    );
    const geometry = offset ? await locator.evaluate(readInk, focusOnly) : data;
    const clippedTexts = geometry.texts.map(clipText);
    const clippedMarks = geometry.marks.map(clipMark);
    for (let i = 0; i < clippedTexts.length; i++) {
      if (clippedTexts[i].trimmed) textTrimmed[i] = true;
    }
    for (let i = 0; i < clippedMarks.length; i++) {
      if (clippedMarks[i].trimmed) markTrimmed[i] = true;
    }
    const hasVisibleTexts = clippedTexts.some((t) => t.rects.length > 0);
    const activeLayers = new Set(
      geometry.marks
        .filter((_, i) => clippedMarks[i].pts.length > 0)
        .map((m) => m.layer),
    );
    if (!hasVisibleTexts && !activeLayers.size) continue;
    const shot = async (style) => {
      const tag = style
        ? await locator.page().addStyleTag({ content: style })
        : null;
      try {
        return await sharp(
          await locator.screenshot({ animations: "disabled", timeout: slow(45000) }),
        )
          .removeAlpha()
          .raw()
          .toBuffer({ resolveWithObject: true });
      } finally {
        if (tag) await tag.evaluate((e) => e.remove());
      }
    };
    const actual = await shot();
    const bgText = hasVisibleTexts ? await shot(hiddenText) : actual;
    const strikes = splitStrikes(geometry.strikes || []);
    for (const label of strikes.thick) thickStrikes.add(label);
    const struck = struckTexts(clippedTexts, strikes.boxes);
    const bgStruck = hasVisibleTexts && struck.some(Boolean)
      ? await shot(hiddenText + strikes.hide) : bgText;

    const w = actual.info.width,
      h = actual.info.height;
    if ([bgText, bgStruck].some((im) => im.info.width !== w || im.info.height !== h))
      throw Error("Visual resized during pixel capture");
    const pixel = (x, y) => 3 * (Math.round(y) * w + Math.round(x));
    const valid = (x, y) =>
      x >= 0 && y >= 0 && Math.round(x) < w && Math.round(y) < h;
    for (const [i, t] of geometry.texts.entries()) {
      const rects = clippedTexts[i].rects;
      if (!rects.length) continue;
      const bg = (struck[i] ? bgStruck : bgText).data;
      tr[i] = Math.min(tr[i], textContrast(t, rects, actual.data, bg, w, h));
    }
    for (const layer of activeLayers) {
      const rule = hiddenMark.replaceAll(
        "[data-gate-mark",
        `[data-gate-layer="${layer}"][data-gate-mark`,
      );
      const bgMark = await shot(rule);
      if (bgMark.info.width !== w || bgMark.info.height !== h)
        throw Error("Mark resized during pixel capture");
      for (const [i, m] of geometry.marks.entries()) {
        if (m.layer !== layer) continue;
        for (const [x, y] of clippedMarks[i].pts) {
          if (!valid(x * DPR, y * DPR)) continue;
          mr[i].push(markContrast(actual.data, bgMark.data, w, h, x, y));
        }
      }
    }
  }
  await scrollers.evaluateAll((es) =>
    es.forEach((e) => {
      e.scrollLeft = 0;
    }),
  );
  await locator.evaluate((e) => {
    for (const n of [
      e,
      ...e.querySelectorAll("[data-gate-text],[data-gate-mark],[data-gate-strike]"),
    ]) {
      n.removeAttribute("data-gate-strike");
      n.removeAttribute("data-gate-text");
      n.removeAttribute("data-gate-mark");
      n.removeAttribute("data-gate-layer");
    }
  });
  const texts = [];
  for (let i = 0; i < data.texts.length; i++) {
    const t = data.texts[i];
    if (textTrimmed[i] && !Number.isFinite(tr[i])) continue;
    texts.push({
      label: t.s,
      kit: t.kit,
      size: t.size,
      ratio: Number.isFinite(tr[i]) ? tr[i] : null,
    });
  }
  const marks = [];
  for (let i = 0; i < data.marks.length; i++) {
    const m = data.marks[i];
    const visiblePoints =
      m.kind === "solid-outline"
        ? mr[i].filter((ratio) => ratio > 1.03)
        : mr[i];
    const rs = (visiblePoints.length ? visiblePoints : mr[i]).sort(
      (a, b) => a - b,
    );
    const ratio =
      rs[
        Math.floor(
          rs.length *
            (m.kind === "solid" || m.kind === "css-solid" ? 0.5 : 0.75),
        )
      ] ?? null;
    if (markTrimmed[i] && ratio == null) continue;
    marks.push({
      label: m.label,
      kit: m.kit,
      focal: m.focal,
      ratio,
    });
  }
  return { texts, marks, thickStrikes: [...thickStrikes] };
}
async function measure(page, rows, { focusOnly = false } = {}) {
  // Sticky site navigation occludes pixels when Playwright scrolls its crop
  // into view. Isolate the artwork without changing document flow or theme.
  await page.evaluate(() => {
    for (const e of document.querySelectorAll("body *")) {
      if (
        e.closest("[data-lesson-article]") ||
        e.querySelector("[data-lesson-article]")
      )
        continue;
      if (["sticky", "fixed"].includes(getComputedStyle(e).position))
        e.setAttribute("data-gate-overlay", "");
    }
  });
  const overlay = await page.addStyleTag({
    content: "[data-gate-overlay]{visibility:hidden!important}",
  });
  const regions = await page.evaluate(collectRegions, rows);
  const out = [];
  for (const r of regions) {
    const el = page.locator(`[data-gate-region="${r.id}"]`);
    const samples = await sampleRegion(el, focusOnly || !!r.focusOnly);
    out.push({ ...r, ...samples });
  }
  await overlay.evaluate((e) => e.remove());
  return out;
}
module.exports = { measure, collectRegions, visibleRect, struckTexts, splitStrikes, thinStrike, textContrast, markContrast };
