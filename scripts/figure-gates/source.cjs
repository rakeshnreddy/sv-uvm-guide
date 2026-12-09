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
function handWords(node) {
  const drawings = descendants(
    node,
    (n) => n.name === "svg" && attr(n, "aria-hidden") !== "true",
  );
  const captions = descendants(node, (n) => n.name === "figcaption").map(
    strings,
  );
  const strips = descendants(node, (n) => hasClass(n, "fig-titlebar")).map(
    (n) => strings(n).join(""),
  );
  const loose = [];
  const wrapperAttributes = [];
  function outside(n) {
    if (
      drawings.includes(n) ||
      n.name === "figcaption" ||
      hasClass(n, "fig-titlebar")
    )
      return;
    if (n.type === "text" || /^mdx(?:Text|Flow)Expression$/.test(n.type))
      loose.push(...strings(n));
    if (
      n.attributes &&
      !(n.name === "svg" && attr(n, "aria-hidden") === "true")
    ) {
      wrapperAttributes.push(...accessible({ ...n, children: [] }));
    }
    (n.children || []).forEach(outside);
  }
  outside(node);
  return {
    captions,
    strips,
    wrapperAttributes,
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
        words: [...words, ...loose],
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
      b = before[i].words,
      want = b.versions[0];
    const same = (x, y) => JSON.stringify(x) === JSON.stringify(y);
    if (
      !same(a.captions, b.captions) ||
      !same(a.wrapperAttributes, b.wrapperAttributes)
    )
      failures.push(item.name + ": caption or wrapper aria changed");
    if (
      !a.versions.length ||
      a.strips.length > 1 ||
      a.strips.some((s) => !want?.titles.flat().includes(s))
    )
      failures.push(item.name + ": missing drawing or incorrect title strip");
    a.versions.forEach((v, j) => {
      for (const key of ["words", "titles", "descriptions", "aria"])
        if (!same(v[key], want?.[key])) {
          const index = v[key].findIndex(
            (value, k) => !same(value, want?.[key]?.[k]),
          );
          const joined = (list) => (list || []).flat().join("");
          if (joined(v[key]) === joined(want?.[key]) &&
            accept(item.name, `composition ${j + 1}: ${key}[${index}]`, v[key][index]))
            continue;
          failures.push(
            `${item.name} composition ${j + 1}: ${key}[${index < 0 ? v[key].length : index}] differs (${JSON.stringify(want?.[key]?.[index])} → ${JSON.stringify(v[key][index])})`,
          );
        }
      if (v.badRefs.length)
        failures.push(
          item.name + ": dangling aria reference " + v.badRefs.join(", "),
        );
    });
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
