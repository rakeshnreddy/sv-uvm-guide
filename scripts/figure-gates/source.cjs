"use strict";

// Inspect the MDX tree. Examples inside fenced code and JSX-looking prose are not visuals.
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const kit = new Set([
  "ArchitectureDiagram",
  "SequenceDiagram",
  "TimingDiagram",
]);
const kits = {
  ArchitectureDiagram: "architecture",
  SequenceDiagram: "sequence",
  TimingDiagram: "timing",
};
// Kit props that only size or space the drawing. A number in one of them is
// not a word a learner reads, so G2 leaves it out of the compared prose. A
// prop that holds text (title, caption, labels, notes) is never listed here.
const kitLayoutProps = new Set([
  "cellWidth",
  "cellHeight",
  "gapX",
  "gapY",
  "cycleWidth",
  "columnWidth",
]);
// True when a kit attribute is a layout prop whose value is a plain number:
// gapX={48}, gapX="48" or gapX={-4}. Any other value stays in the prose.
function layoutNumber(a) {
  if (!kitLayoutProps.has(a.name)) return false;
  if (typeof a.value === "string") return /^-?\d+(?:\.\d+)?$/.test(a.value.trim());
  const expression = a.value?.data?.estree?.body?.[0]?.expression;
  if (expression?.type === "UnaryExpression" && expression.operator === "-")
    return expression.argument?.type === "Literal" && typeof expression.argument.value === "number";
  return expression?.type === "Literal" && typeof expression.value === "number";
}
const pictures = new Set([
  "img",
  "picture",
  "canvas",
  "video",
  "object",
  "iframe",
  "Image",
]);
const norm = (s) => s.replace(/\s+/g, " ").trim();
const attr = (node, name) =>
  node.attributes?.find((a) => a.name === name)?.value;
const hasClass = (node, name) =>
  String(attr(node, "className") || "")
    .split(/\s+/)
    .includes(name);
function walk(node, visit) {
  if (visit(node) !== false)
    for (const child of node.children || []) walk(child, visit);
}
function descendants(node, predicate) {
  const found = [];
  walk(node, (n) => {
    if (predicate(n)) found.push(n);
  });
  return found;
}
function strings(node) {
  const words = [];
  walk(node, (n) => {
    if (n.type === "text" || n.type === "inlineCode") words.push(n.value);
    if (/^mdx(?:Text|Flow)Expression$/.test(n.type)) {
      const expression = n.data?.estree?.body?.[0]?.expression;
      words.push(
        expression?.type === "Literal"
          ? String(expression.value)
          : "{" + n.value + "}",
      );
    }
  });
  return words.filter((s) => s.trim());
}
const SVG_ID_RE =
  /url\(\s*['"]?#[\w:.-]+['"]?\s*\)|(?:\bhref|\bid)\s*=\s*["']#?[\w:.-]+["']/gi;
const LITERAL_COLOUR_RE =
  /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{4}|[\da-f]{3})(?![\w-])|\b(?:rgb|hsl)a?\(\s*[-+.\d]|\b(?:bg|text|fill|stroke|border(?:-[trblxyse])?|from|via|to|ring(?:-offset)?|divide|outline|decoration|shadow|accent|caret|placeholder|gradient|underline-offset)-(?:slate|gray|grey|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)\b|\b(?:bg|text|fill|stroke|border(?:-[trblxyse])?|ring|from|via|to|shadow)-(?:black|white)\b/gi;
const PALETTE_SHADE_RE =
  /^(bg|text|fill|stroke|border(?:-[trblxyse])?|from|via|to|ring(?:-offset)?|divide|outline|decoration|shadow|accent|caret|placeholder|gradient|underline-offset)-(slate|gray|grey|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|[1-9]00|950)$/;
const PALETTE_BW_RE =
  /^(bg|text|fill|stroke|border(?:-[trblxyse])?|ring|from|via|to|shadow)-(black|white)$/;
const VARIANT_PREFIX_RE =
  /(?:^|[\s"'`(),;])(!?(?:(?:[^\s"'`{}(),;:[\]]+|\[[^\s"'`{}[\]]*\])+:)*!?)$/;
const OPACITY_SUFFIX_RE =
  /^(\/(?:\d+(?:\.\d+)?|\[[^\s"'`{}[\]#]+\]))?(?=$|[\s"'`{}(),;])/;

function maskSvgIds(source) {
  // Only literal paint. SVG fragment references such as url(#abc) are IDs.
  return source.replace(SVG_ID_RE, (s) => s.replace(/[^\r\n]/g, " "));
}

function literalColours(source) {
  const withoutIds = maskSvgIds(source);
  return Array.from(withoutIds.matchAll(LITERAL_COLOUR_RE), (m) => ({
    token: m[0],
    line: source.slice(0, m.index).split("\n").length,
  }));
}

function parseTailwindColourAt(text, index, token) {
  const shadeMatch = PALETTE_SHADE_RE.exec(token);
  const bwMatch = shadeMatch ? null : PALETTE_BW_RE.exec(token);
  if (!shadeMatch && !bwMatch) return null;
  const prefixMatch = VARIANT_PREFIX_RE.exec(text.slice(0, index));
  if (!prefixMatch) return null;
  const suffixMatch = OPACITY_SUFFIX_RE.exec(text.slice(index + token.length));
  if (!suffixMatch) return null;
  const variants = prefixMatch[1];
  const opacity = suffixMatch[1] || "";
  const full = variants + token + opacity;
  if (shadeMatch) {
    return {
      kind: "shade",
      key: `${variants}${shadeMatch[1]}-${shadeMatch[2]}`,
      full,
    };
  }
  return {
    kind: "bw",
    key: null,
    full,
  };
}

function scanLineColours(line) {
  const withoutIds = maskSvgIds(String(line || ""));
  return Array.from(withoutIds.matchAll(LITERAL_COLOUR_RE), (m) => ({
    token: m[0],
    parsed: parseTailwindColourAt(withoutIds, m.index, m[0]),
  }));
}

function classifyLineColours(beforeLine = "", afterLine = "") {
  const beforeTokens = scanLineColours(beforeLine)
    .map((item) => item.parsed)
    .filter((parsed) => parsed !== null);
  const afterItems = scanLineColours(afterLine);
  const matched = new Array(afterItems.length).fill(null);

  // Match the two lines' colours IN ORDER (a weighted longest common
  // subsequence), so swapping two hues is never read as "unchanged" or as two
  // shade-only edits. Two tokens can pair when they share variant + utility +
  // hue (shaded colours) or are the same black/white token. The weights
  // maximise the number of pairs first, then prefer exact (unchanged) pairs.
  const keyOf = (p) => (p.kind === "shade" ? p.key : p.full);
  const n = beforeTokens.length;
  const m = afterItems.length;
  const pairWeight = n + m + 1;
  const weight = (i, j) => {
    const p = afterItems[j].parsed;
    if (!p || keyOf(beforeTokens[i]) !== keyOf(p)) return 0;
    return pairWeight + (beforeTokens[i].full === p.full ? 1 : 0);
  };
  const best = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) {
      const w = weight(i, j);
      best[i][j] = Math.max(
        best[i + 1][j],
        best[i][j + 1],
        w ? w + best[i + 1][j + 1] : 0,
      );
    }
  for (let i = 0, j = 0; i < n && j < m; ) {
    const w = weight(i, j);
    if (w && best[i][j] === w + best[i + 1][j + 1]) {
      const p = afterItems[j].parsed;
      matched[j] = {
        kind: beforeTokens[i].full === p.full ? "unchanged" : "shadeOnly",
        before: beforeTokens[i].full,
        after: p.full,
      };
      i++;
      j++;
    } else if (best[i][j] === best[i + 1][j]) i++;
    else j++;
  }

  const shadeOnly = [];
  const unchanged = [];
  const failed = [];
  for (let i = 0; i < afterItems.length; i++) {
    const item = afterItems[i];
    const hit = matched[i];
    if (hit?.kind === "unchanged") {
      unchanged.push({
        token: item.token,
        before: hit.before,
        after: hit.after,
      });
    } else if (hit?.kind === "shadeOnly") {
      shadeOnly.push({
        token: item.token,
        before: hit.before,
        after: hit.after,
      });
    } else {
      failed.push({ token: item.token });
    }
  }
  return { shadeOnly, unchanged, failed };
}

// G7's verdict for one changed line. Unchanged colours are accepted only when
// the same line also carries a shade-only change; on any other changed line
// they fail as every literal colour did before shade-only changes existed.
function changedLineColours(beforeLine = "", afterLine = "") {
  const { shadeOnly, unchanged, failed } = classifyLineColours(
    beforeLine,
    afterLine,
  );
  const keepUnchanged = shadeOnly.length > 0;
  return {
    shadeOnly,
    accepted: keepUnchanged ? unchanged : [],
    // With no shade-only change, unchanged + failed is every colour on the
    // line; rescan to keep them in line order.
    failed: keepUnchanged
      ? failed
      : scanLineColours(afterLine).map(({ token }) => ({ token })),
  };
}

function shadeOnlyChange(beforeLine = "", afterLine = "") {
  const { shadeOnly, failed } = classifyLineColours(beforeLine, afterLine);
  return shadeOnly.length > 0 && failed.length === 0;
}

function changedLineMap(diff = "") {
  const map = new Map();
  for (const [, oldStart, oldCount, newStart, newCount] of String(
    diff,
  ).matchAll(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm)) {
    const oStart = Number(oldStart);
    const oCount = oldCount === undefined ? 1 : Number(oldCount);
    const nStart = Number(newStart);
    const nCount = newCount === undefined ? 1 : Number(newCount);
    for (let i = 0; i < nCount; i++) {
      map.set(nStart + i, i < oCount ? oStart + i : null);
    }
  }
  return map;
}
function accessible(node, suffix = "") {
  const entries = [];
  walk(node, (n) => {
    const attributes = {};
    for (const a of n.attributes || []) {
      if (!(a.name === "role" || a.name?.startsWith("aria-"))) continue;
      if (
        a.name === "aria-hidden" &&
        (hasClass(n, "fig-fx") ||
          hasClass(n, "fig-titlebar") ||
          (n !== node &&
            !strings(n).length &&
            (a.value === "true" || a.value == null)))
      )
        continue;
      let value =
        typeof a.value === "object" && a.value ? a.value.value : a.value;
      if (suffix && ["aria-labelledby", "aria-describedby"].includes(a.name)) {
        value = String(value)
          .split(/\s+/)
          .map((id) => (id.endsWith(suffix) ? id.slice(0, -suffix.length) : id))
          .join(" ");
      }
      attributes[a.name] = value;
    }
    if (Object.keys(attributes).length)
      entries.push([
        n.name,
        Object.fromEntries(Object.entries(attributes).sort()),
      ]);
  });
  return entries;
}
// An attribute's value as the learner's tools read it: aria-label="x" and
// aria-label={"x"} are the same value.
function attributeValue(a) {
  if (a.value == null || typeof a.value !== "object") return a.value;
  const expression = a.value.data?.estree?.body?.[0]?.expression;
  if (expression?.type === "Literal") return String(expression.value);
  return "{" + a.value.value + "}";
}
// The attributes of an HTML picture that carry words or what it shows: the
// words themselves, the role and names assistive technology reads, table
// structure (scope, spans, headers), language and direction, and ids that
// labels point at. Class names, style, data-fig-* and the other layout
// attributes are paint, except the hiding ones pictureHiding reads.
const pictureAttributes = new Set([
  "alt", "title", "src", "href",
  "scope", "colSpan", "colspan", "rowSpan", "rowspan", "headers", "abbr",
  "lang", "xmlLang", "dir", "id", "htmlFor", "dateTime", "start", "reversed",
]);
const pictureAttribute = (name) =>
  name === "role" || name?.startsWith("aria-") || pictureAttributes.has(name);
// Elements that carry no role of their own: a picture may gain, lose or swap
// these around its words. Every other element name (table, th, td, code, li,
// a heading, strong, ...) gives its words a role and is compared in order.
const neutralElements = new Set(["div", "span"]);
// Classes that hide or reveal what an element holds, with any variant prefix
// (sm:hidden, dark:invisible). Display classes such as sm:block count only on
// an element that also carries one of these, where they reveal it again.
// scale-0 shrinks an element to nothing, text-[0px] sets its words at no
// size and opacity-[0] is opacity-0 written as an arbitrary value.
const HIDING_CLASS_RE =
  /^(?:hidden|sr-only|not-sr-only|invisible|visible|collapse|opacity-0|text-transparent|scale-(?:[xy]-)?0|text-\[0(?:\.0*)?(?:px|em|rem)?\]|opacity-\[0(?:\.0*)?%?\])$/;
const DISPLAY_CLASS_RE =
  /^(?:block|inline|inline-block|flex|inline-flex|grid|inline-grid|table|table-cell|table-row|contents|flow-root|list-item)$/;
const HIDING_STYLE_RES = [
  ["display", /\bdisplay\s*:\s*["'`]?none\b/],
  ["visibility", /\bvisibility\s*:\s*["'`]?(?:hidden|collapse)\b/],
  ["opacity", /\bopacity\s*:\s*["'`]?0*(?:\.0*)?["'`]?\s*(?:[,;}]|$)/],
  ["content-visibility", /\bcontent-?[vV]isibility\s*:\s*["'`]?hidden\b/],
  ["font-size", /\bfont-?[sS]ize\s*:\s*["'`]?0(?:px|em|rem)?["'`]?\s*(?:[,;}]|$)/],
];
// What hides an element of a picture from a reader or from assistive
// technology: the hidden and inert attributes, a hiding class, an inline
// style that hides it. Empty when nothing does.
function pictureHiding(n) {
  const marks = [];
  for (const a of n.attributes || []) {
    if (a.name === "hidden" || a.name === "inert") {
      // hidden={false} and inert={false} hide nothing (a literal false reads
      // as "false").
      const value = attributeValue(a);
      if (value !== "false" && value !== "{false}") marks.push(`${a.name}=${value ?? ""}`);
    } else if (a.name === "className" || a.name === "class") {
      const tokens = String(attributeValue(a) ?? "")
        .split(/[\s"'`{}()+,?]+/)
        .filter(Boolean);
      const base = (t) => t.replace(/^!/, "").split(":").at(-1).replace(/^!/, "");
      const hiding = tokens.filter((t) => HIDING_CLASS_RE.test(base(t)));
      if (hiding.length)
        marks.push(
          ...tokens.filter(
            (t) => HIDING_CLASS_RE.test(base(t)) || DISPLAY_CLASS_RE.test(base(t)),
          ),
        );
    } else if (a.name === "style") {
      const value = String(attributeValue(a) ?? "");
      for (const [property, re] of HIDING_STYLE_RES)
        if (re.test(value)) marks.push(`style:${property}`);
    }
  }
  return marks.sort();
}
// What G2 compares for a figure with no svg (an HTML picture): its words in
// document order, one entry per whitespace-separated word (so wrapping a word
// in a new element is not a change of words); its word-bearing attributes in
// document order; the names of its elements that give words a role, in
// document order; and every element holding words that something hides,
// with what hides it. div and span wrappers, layout classes and layout style
// are not compared.
//
// Inside an svg that is aria-hidden (a decorative picture beside the words,
// as in a figure whose every svg is aria-hidden) only the words and what
// hides them are compared: its element names, gradient ids and other
// attributes are paint that assistive technology never reads. Which words lie
// in such an svg is compared too (silent: [place among the words, word]), so
// words moved out of the visible HTML into it, in the same order, still differ.
function pictureWords(node) {
  const words = [];
  const silent = [];
  const attributes = [];
  const elements = [];
  const hidden = [];
  const decorative = new Set();
  walk(node, (n) => {
    const ariaHidden = (n.attributes || []).find((a) => a.name === "aria-hidden");
    if (n.name === "svg" && n !== node && ariaHidden &&
      [null, undefined, "true", "{true}"].includes(attributeValue(ariaHidden)))
      for (const c of descendants(n, (c) => c !== n)) decorative.add(c);
    const paint = decorative.has(n);
    if (n.name && !neutralElements.has(n.name) && !paint) elements.push(n.name);
    // An element holds words when it has text or a named descendant (an img
    // alt, an aria-label, a title); hiding a decorative element is paint.
    const named = descendants(n, (c) =>
      ["alt", "aria-label", "title"].some((k) => attr(c, k)),
    ).flatMap((c) =>
      ["alt", "aria-label", "title"].map((k) => attr(c, k)).filter(Boolean),
    );
    if (n.name && (strings(n).length || named.length)) {
      const marks = pictureHiding(n);
      if (marks.length)
        hidden.push([norm([...strings(n), ...named.map(String)].join(" ")), marks]);
    }
    const from = words.length;
    if (n.type === "text" || n.type === "inlineCode")
      words.push(...n.value.split(/\s+/).filter(Boolean));
    else if (/^mdx(?:Text|Flow)Expression$/.test(n.type))
      words.push(...strings(n).flatMap((s) => s.split(/\s+/)).filter(Boolean));
    if (paint) words.slice(from).forEach((word, i) => silent.push([from + i, word]));
    for (const a of paint ? [] : n.attributes || []) {
      if (!pictureAttribute(a.name)) continue;
      // A decorative element with no words of its own may be hidden from
      // assistive technology without changing what the figure says.
      if (
        a.name === "aria-hidden" &&
        n !== node &&
        !strings(n).length &&
        (attributeValue(a) === "true" || a.value == null)
      )
        continue;
      attributes.push([a.name, attributeValue(a)]);
    }
  });
  return { words, attributes, elements, hidden, silent };
}
// Which responsive copy of a drawing an svg is: "phone" when it or a wrapper
// inside the figure is hidden from the sm breakpoint up, "wide" when it is
// hidden below a breakpoint and shown above it, null when it always shows.
function composition(chain) {
  const classes = chain.flatMap((n) =>
    String(attr(n, "className") || "").split(/\s+/),
  );
  if (classes.some((c) => /^(?:sm|md|lg):hidden$/.test(c))) return "phone";
  if (
    classes.includes("hidden") &&
    classes.some((c) => /^(?:sm|md|lg):(?:block|flex|grid|inline|inline-block|inline-flex|table)$/.test(c))
  )
    return "wide";
  return null;
}
function handWords(node) {
  const drawings = [];
  const chains = [];
  (function find(n, chain) {
    if (n.name === "svg" && attr(n, "aria-hidden") !== "true") {
      drawings.push(n);
      chains.push([...chain, n]);
    }
    for (const child of n.children || []) find(child, n === node ? chain : [...chain, n]);
  })(node, []);
  // One drawing may be drawn twice, a wide copy and a phone copy side by side
  // in the source. A wide copy next to a phone copy is one drawing; every other
  // svg is a drawing of its own.
  const kinds = chains.map(composition);
  const groups = [];
  kinds.forEach((kind, i) => {
    const last = groups.at(-1);
    if (
      kind &&
      last &&
      last.end === i - 1 &&
      last.kinds.every(Boolean) &&
      !last.kinds.includes(kind)
    ) {
      last.kinds.push(kind);
      last.end = i;
    } else groups.push({ kinds: [kind], end: i });
  });
  const group = [];
  groups.forEach((g, gi) => g.kinds.forEach(() => group.push(gi)));
  const captions = descendants(node, (n) => n.name === "figcaption").map(
    strings,
  );
  const strips = descendants(node, (n) => hasClass(n, "fig-titlebar")).map(
    (n) => strings(n).join(""),
  );
  const loose = [];
  const wrapperAttributes = [];
  // A strip whose words are not a <title> of the figure's drawings is a
  // visible heading made into a strip: its words are read where it stands.
  const titleTexts = drawings.flatMap((svg) =>
    descendants(svg, (n) => n.name === "title").map((n) => strings(n).join("")),
  );
  // Every element outside the drawings and the caption that holds words, in
  // reading order: its name, id, words, where its words start among the
  // words read so far, how many drawings come before it, whether it or a
  // wrapper hides it, and whether it is a strip. compareWords accepts a strip
  // made from a heading when the base holds that heading here.
  const holders = [];
  const headingStrips = [];
  const looseWithStrips = [];
  // The words outside the drawings that lie in an aria-hidden svg, each with
  // its place among those words: moving a word into one is a change.
  const silent = [];
  let drawn = 0;
  // How a holder's words are read: for the holder and each element inside it
  // that holds words or a name (an alt, aria-label, title), its name when it
  // gives words a role, its word-bearing attributes (aria-hidden included,
  // even on the strip itself) and what hides it. A wordless child, such as
  // the hand-made strip's indicator span, is paint and is not read. A heading
  // made into a strip must be read exactly as the base heading was.
  const named = ["alt", "aria-label", "aria-labelledby", "aria-describedby", "title"];
  const reading = (holder) => {
    const out = [];
    walk(holder, (c) => {
      if (!c.name) return;
      if (c !== holder && !strings(c).length && !named.some((k) => attr(c, k) != null)) return;
      out.push([
        neutralElements.has(c.name) ? null : c.name,
        (c.attributes || [])
          .filter((a) => pictureAttribute(a.name) && !(c === holder && a.name === "id"))
          .map((a) => [a.name, attributeValue(a) ?? null]),
        pictureHiding(c),
      ]);
    });
    return out;
  };
  function outside(n, hidden = false, inHiddenSvg = false) {
    if (drawings.includes(n)) {
      drawn++;
      return;
    }
    if (n.name === "figcaption") return;
    const hides = hidden || (!!n.name && pictureHiding(n).length > 0);
    const strip = hasClass(n, "fig-titlebar");
    if (n.name && n !== node && strings(n).length) {
      const entry = {
        tag: n.name,
        id: attr(n, "id") || null,
        words: strings(n),
        at: looseWithStrips.length,
        after: drawn,
        hidden: hides,
        strip,
        reading: reading(n),
      };
      holders.push(entry);
      if (strip && !titleTexts.includes(entry.words.join(""))) {
        headingStrips.push(entry);
        looseWithStrips.push(...entry.words);
      }
    }
    if (strip) return;
    if (n.type === "text" || /^mdx(?:Text|Flow)Expression$/.test(n.type)) {
      loose.push(...strings(n));
      if (inHiddenSvg) strings(n).forEach((word, i) => silent.push([looseWithStrips.length + i, word]));
      looseWithStrips.push(...strings(n));
    }
    if (
      n.attributes &&
      !(n.name === "svg" && attr(n, "aria-hidden") === "true")
    ) {
      wrapperAttributes.push(...accessible({ ...n, children: [] }));
    }
    // Every svg read here is aria-hidden: the announced ones are the drawings.
    (n.children || []).forEach((c) => outside(c, hides, inHiddenSvg || n.name === "svg"));
  }
  outside(node);
  return {
    captions,
    strips,
    holders,
    headingStrips,
    wrapperAttributes,
    silent,
    // A figure whose every svg is aria-hidden has no announced drawing: its
    // words are HTML text beside decorative pictures, compared as an HTML
    // picture's are (in reading order) by compareWords.
    html: drawings.length ? null : pictureWords(node),
    versions: drawings.map((svg, i) => {
      const titles = descendants(svg, (n) => n.name === "title").map(strings);
      const descriptions = descendants(svg, (n) => n.name === "desc").map(
        strings,
      );
      const words = [];
      walk(svg, (n) => {
        if (["title", "desc"].includes(n.name)) return false;
        if (n.type === "text" || /^mdx(?:Text|Flow)Expression$/.test(n.type))
          words.push(...strings(n));
      });
      const ids = descendants(svg, (n) => attr(n, "id")).map((n) =>
        attr(n, "id"),
      );
      const refs = descendants(
        svg,
        (n) => attr(n, "aria-labelledby") || attr(n, "aria-describedby"),
      ).flatMap((n) =>
        ["aria-labelledby", "aria-describedby"].flatMap((k) =>
          String(attr(n, k) || "")
            .split(/\s+/)
            .filter(Boolean),
        ),
      );
      return {
        group: group[i],
        kind: kinds[i],
        words: [...words, ...loose],
        wordsWithStrips: [...words, ...looseWithStrips],
        titles,
        descriptions,
        aria: accessible(svg, i ? "-s" : ""),
        badRefs: refs.filter((id) => !ids.includes(id)),
      };
    }),
  };
}
async function inspectSource(source, loaders = new Map()) {
  const [{ unified }, { default: parse }, { default: mdx }] = await Promise.all(
    [import("unified"), import("remark-parse"), import("remark-mdx")],
  );
  const body = matter(source).content;
  const prefix = source.slice(0, source.length - body.length);
  const tree = unified().use(parse).use(mdx).parse(body);
  const visuals = [];
  const permittedRoles = [];
  const edits = [];
  const start = (n) => n.position.start.offset;
  const end = (n) => n.position.end.offset;
  walk(tree, (n) => {
    let kind;
    if (
      (n.name === "figure" && descendants(n, (c) => c.name === "svg").length) ||
      n.name === "svg"
    )
      kind = "drawing";
    else if (kit.has(n.name)) kind = "kit";
    else if (loaders.has(n.name)) kind = "interactive";
    else if (
      pictures.has(n.name) ||
      n.type === "image" ||
      n.type === "imageReference" ||
      n.name === "figure"
    )
      kind = "picture";
    if (!kind) return;
    const raw = body.slice(start(n), end(n));
    const title = descendants(n, (c) => c.name === "title")[0];
    const name =
      attr(n, "title") ||
      (title && strings(title).join("")) ||
      attr(n, "aria-label") ||
      n.alt ||
      attr(n, "alt") ||
      n.name ||
      n.url;
    const item = {
      kind,
      name,
      tag: n.name || n.type,
      key: kits[n.name] || (kind === "interactive" ? n.name : kind),
      line: n.position.start.line + prefix.split("\n").length - 1,
      raw,
    };
    visuals.push(item);
    if (kind === "drawing") {
      item.words = handWords(n);
      edits.push([start(n), end(n), "[[drawing]]"]);
    } else if (kind === "picture" && n.name === "figure") {
      // An HTML picture: its words and word-bearing attributes are compared
      // in compareWords, its markup (classes, style, wrappers) is paint.
      item.picture = pictureWords(n);
      edits.push([start(n), end(n), "[[picture]]"]);
    } else {
      // Remove only permitted keys inside their actual JSX attributes / object data.
      for (const a of n.attributes || []) {
        if (
          (kind === "kit" && (a.name === "focus" || layoutNumber(a))) ||
          (kind === "interactive" &&
            /^placeholder(?:Mid|Mobile|Tablet)?Height$/.test(a.name))
        ) {
          const jsx = require("@babel/parser").parseExpression(raw, {
            plugins: ["jsx"],
          });
          const property = jsx.openingElement.attributes.find(
            (p) => p.name?.name === a.name,
          );
          let at = start(n) + property.start;
          while (at > start(n) && /\s/.test(body[at - 1])) at--;
          edits.push([at, start(n) + property.end, ""]);
        } else if (
          kind === "kit" &&
          ["nodes", "participants"].includes(a.name)
        ) {
          for (const obj of a.value?.data?.estree?.body?.[0]?.expression
            ?.elements || []) {
            for (const p of obj?.properties || []) {
              if (
                p.key?.name !== "role" ||
                !["design", "testbench"].includes(p.value?.value)
              )
                continue;
              const id = obj.properties.find((k) => k.key?.name === "id")?.value
                ?.value;
              permittedRoles.push({
                visual: visuals.length - 1,
                id,
                role: p.value.value,
              });
              let from = p.start,
                to = p.end;
              while (from && /\s/.test(body[from - 1])) from--;
              if (body[from - 1] === ",") from--;
              else if (/^\s*,/.test(body.slice(to)))
                to += body.slice(to).match(/^\s*,/)[0].length;
              edits.push([from, to, ""]);
            }
          }
        }
      }
    }
    return false;
  });
  let prose = body;
  for (const [a, b, replacement] of edits.sort((a, b) => b[0] - a[0]))
    prose = prose.slice(0, a) + replacement + prose.slice(b);
  return { prose: prefix + prose, visuals, permittedRoles };
}
// `accept(figure, element, value)` may acknowledge a drawing string that a fix
// split differently: only when the joined text of that kind is unchanged.
/**
 * @param {(figure: string, element: string, value: string) => boolean} [accept]
 */
function compareWords(base, current, accept = () => false) {
  const failures = [];
  if (base.prose !== current.prose)
    failures.push(
      "Prose, figure order, or protected embed props differ from base",
    );
  for (const role of base.permittedRoles) {
    if (
      !current.permittedRoles.some(
        (r) =>
          r.visual === role.visual && r.id === role.id && r.role === role.role,
      )
    ) {
      failures.push(
        `Existing kit role changed on ${role.id} at visual ${role.visual + 1}`,
      );
    }
  }
  const drawings = (v) => v.visuals.filter((i) => i.kind === "drawing");
  const before = drawings(base),
    after = drawings(current);
  if (before.length !== after.length)
    failures.push(`Drawing count ${before.length} → ${after.length}`);
  for (const [i, item] of after.entries()) {
    if (!before[i]) continue;
    const a = item.words,
      b = before[i].words;
    // Pair each composition with its own drawing in the base. When the figure
    // holds as many drawings as the base did (a wide and a phone copy of one
    // drawing count once), the k-th drawing is compared with the base's k-th,
    // a copy with the base copy of the same kind if there is one. Otherwise
    // every composition is compared with the base's first drawing.
    const groups = (list) => new Set(list.map((v) => v.group)).size;
    const paired = groups(a.versions) === groups(b.versions);
    const counterpart = (v) => {
      if (!paired) return b.versions[0];
      const mine = b.versions.filter((w) => w.group === v.group);
      return mine.find((w) => w.kind === v.kind) || mine[0];
    };
    const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
    if (
      !same(a.captions, b.captions) ||
      !same(a.wrapperAttributes, b.wrapperAttributes)
    )
      failures.push(item.name + ": caption or wrapper aria changed");
    // A title strip is the drawing's <title> shown above it, or a visible
    // heading of the base figure that now carries fig-titlebar: the base held
    // an element of the same name and id, not hidden (it may already be a
    // strip made from a heading), with the same words, at the same place in
    // reading order, read the same way (no role, name, title, aria-hidden or
    // hiding of it or of a child holding its words added or changed). The
    // figure's words are then compared with the strip's words read in that
    // place, so a strip that repeats words already shown still fails.
    const fromHeading = (s) =>
      !s.hidden &&
      (b.holders || []).some(
        (h) =>
          !h.hidden &&
          h.tag === s.tag &&
          h.id === s.id &&
          h.at === s.at &&
          h.after === s.after &&
          same(h.words, s.words) &&
          same(h.reading, s.reading),
      );
    const headings = (a.headingStrips || []).filter(
      (s) =>
        !b.versions.some((w) => w.titles.flat().includes(s.words.join(""))) &&
        fromHeading(s),
    );
    const html = !a.versions.length && !b.versions.length && a.html && b.html;
    if (
      (!a.versions.length && !html) ||
      a.strips.length > 1 ||
      a.strips.some(
        (s) =>
          !b.versions.some((w) => w.titles.flat().includes(s)) &&
          !headings.some((h) => h.words.join("") === s),
      )
    )
      failures.push(item.name + ": missing drawing or incorrect title strip");
    // A figure whose svgs are all aria-hidden, at base and now: its words,
    // word-bearing attributes, role-giving elements and hidden word-holders
    // in reading order, as for an HTML picture.
    if (html)
      for (const key of ["words", "attributes", "elements", "hidden", "silent"]) {
        const x = b.html[key],
          y = a.html[key];
        if (same(x, y)) continue;
        let k = 0;
        while (k < Math.max(x.length, y.length) && same(x[k], y[k])) k++;
        failures.push(
          `${item.name} picture: ${key}[${k}] differs (${JSON.stringify(x[k])} → ${JSON.stringify(y[k])})`,
        );
      }
    // Beside an announced drawing the same holds for the words around it.
    else if (!same(a.silent, b.silent))
      failures.push(item.name + ": words moved into or out of an aria-hidden svg");
    a.versions.forEach((v, j) => {
      const want = counterpart(v);
      for (const key of ["words", "titles", "descriptions", "aria"]) {
        // Words are read with any heading strip in its place, on both sides.
        const read = (w) => (key === "words" && w?.wordsWithStrips) || w?.[key];
        const mine = read(v), theirs = read(want);
        if (!same(mine, theirs)) {
          let index = mine.findIndex(
            (value, k) => !same(value, theirs?.[k]),
          );
          if (index < 0) index = mine.length;
          const joined = (list) => (list || []).flat().join("");
          if (joined(mine) === joined(theirs) &&
            accept(item.name, `composition ${j + 1}: ${key}[${index}]`, mine[index]))
            continue;
          failures.push(
            `${item.name} composition ${j + 1}: ${key}[${index}] differs (${JSON.stringify(theirs?.[index])} → ${JSON.stringify(mine[index])})`,
          );
        }
      }
      if (v.badRefs.length)
        failures.push(
          item.name + ": dangling aria reference " + v.badRefs.join(", "),
        );
    });
  }
  // HTML pictures (a figure with no svg): their words, word-bearing
  // attributes, role-giving element names and hidden word-holders, in order.
  // The prose holds a placeholder for each, so a
  // picture added, removed or moved already fails the prose comparison.
  const pictures = (v) => v.visuals.filter((i) => i.picture);
  const was = pictures(base),
    now = pictures(current);
  if (was.length !== now.length)
    failures.push(`Picture count ${was.length} → ${now.length}`);
  for (const [i, item] of now.entries()) {
    if (!was[i]) continue;
    for (const key of ["words", "attributes", "elements", "hidden"]) {
      const x = was[i].picture[key],
        y = item.picture[key];
      if (JSON.stringify(x) === JSON.stringify(y)) continue;
      let k = 0;
      while (k < Math.max(x.length, y.length) && JSON.stringify(x[k]) === JSON.stringify(y[k])) k++;
      failures.push(
        `${item.name} picture: ${key}[${k}] differs (${JSON.stringify(x[k])} → ${JSON.stringify(y[k])})`,
      );
    }
  }
  return failures;
}
// A lesson visual's literal paints that its base instance did not have: each
// base token pays for one current token of the same text.
function addedPaints(raw, baseRaw) {
  const left = new Map();
  for (const m of baseRaw == null ? [] : literalColours(baseRaw))
    left.set(m.token, (left.get(m.token) || 0) + 1);
  const added = [], kept = [];
  for (const m of literalColours(raw)) {
    if (left.get(m.token)) {
      left.set(m.token, left.get(m.token) - 1);
      kept.push(m);
    } else added.push(m);
  }
  return { added, kept };
}
function loadEmbeds() {
  const source = fs.readFileSync(
    path.join(__dirname, "../../src/components/mdx/LazyMdxInteractive.tsx"),
    "utf8",
  );
  return new Map(
    Array.from(
      source.matchAll(/^\s*(\w+):\s*\(\)\s*=>\s*import\("@\/(.*?)"\)/gm),
      (m) => [m[1], "src/" + m[2] + ".tsx"],
    ),
  );
}
module.exports = {
  inspectSource,
  compareWords,
  addedPaints,
  literalColours,
  classifyLineColours,
  changedLineColours,
  shadeOnlyChange,
  changedLineMap,
  loadEmbeds,
  norm,
  kitLayoutProps,
};
