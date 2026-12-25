import wavedrom from 'wavedrom';

export interface WaveDromSignal {
  name?: string;
  wave?: string;
  data?: unknown;
  [key: string]: unknown;
}

export interface WaveDromSource {
  signal: WaveDromSignal[];
  edge?: string[];
  config?: Record<string, unknown>;
  head?: Record<string, unknown>;
  foot?: Record<string, unknown>;
  [key: string]: unknown;
}

interface WaveDromModule {
  renderWaveElement?: (
    index: number,
    source: WaveDromSource,
    outputElement: HTMLElement,
    waveSkin?: unknown,
    notFirstSignal?: boolean,
  ) => void;
  waveSkin?: unknown;
}

const wavedromApi = wavedrom as WaveDromModule;

let nextWaveDromIndex = 0;

function isWaveDromSource(value: unknown): value is WaveDromSource {
  return Boolean(value) && typeof value === 'object' && Array.isArray((value as WaveDromSource).signal);
}

export function createWaveDromIndex(): number {
  const index = nextWaveDromIndex;
  nextWaveDromIndex += 1;
  return index;
}

export function parseWaveDromSource(source: WaveDromSource | string): WaveDromSource {
  const parsedSource = typeof source === 'string' ? parseWaveDromJson(source) : source;

  if (!isWaveDromSource(parsedSource)) {
    throw new Error('Waveform spec must be an object with a signal array.');
  }

  return parsedSource;
}

export function renderWaveDromToElement({
  index,
  source,
  outputElement,
  notFirstSignal = false,
}: {
  index: number;
  source: WaveDromSource;
  outputElement: HTMLElement;
  notFirstSignal?: boolean;
}): void {
  if (typeof wavedromApi.renderWaveElement !== 'function') {
    throw new Error('WaveDrom render API is unavailable.');
  }

  wavedromApi.renderWaveElement(
    index,
    source,
    outputElement,
    wavedromApi.waveSkin,
    notFirstSignal,
  );

  const svg = outputElement.querySelector('svg');
  if (svg) {
    scopeSkinRules(svg);
    paintEdgesFromSurface(svg);
    svg.removeAttribute('width');
    svg.style.display = 'block';
    svg.style.height = 'auto';
    svg.style.maxWidth = 'none';
    svg.setAttribute('aria-hidden', 'true');
  }
}

// The skin's <style> is a flat list of rules with bare selectors: "text{font-size:11pt;...}", ".h1{...}",
// ".muted{...}", ".s1{...}". A <style> inside inline svg applies to the whole page, so those rules reached
// every other svg (and html element) of a lesson with a waveform. Scope them; :where() adds no specificity,
// so the order in which the skin's rules and the surface rules win stays as it was.
// - The text rule names this diagram's own svg.
// - The class rules name a marker on the element itself: the lane shapes are <use> copies of the skin's
//   <defs>, and a selector that names an ancestor does not match inside a copy, but the copy keeps the marker.
const SKIN_PART_ATTR = 'data-wavedrom-part';
const SKIN_RULE_SELECTOR = /(^|\})\s*([^{}@]+)\{/g;

export function scopeSkinCss(css: string, svgId: string): string {
  const scopeSelector = (selector: string) =>
    selector.startsWith('.') ? `${selector}:where([${SKIN_PART_ATTR}])` : `:where(#${svgId}) ${selector}`;
  return css.replace(
    SKIN_RULE_SELECTOR,
    (_rule, before: string, selectors: string) =>
      `${before}${selectors.split(',').map((selector) => scopeSelector(selector.trim())).join(',')}{`,
  );
}

function scopeSkinRules(svg: SVGSVGElement): void {
  if (!svg.id) return;
  svg.querySelectorAll('[class]').forEach((element) => element.setAttribute(SKIN_PART_ATTR, ''));
  svg.querySelectorAll('style').forEach((style) => {
    style.textContent = scopeSkinCss(style.textContent ?? '', svg.id);
  });
}

// Group brackets and edges carry WaveDrom's blue inline. Read the surface's --wd-edge there (the blue stays the
// fallback), so the colour does not depend on an !important rule that also beats the figure gate's hide rule.
function paintEdgesFromSurface(svg: SVGSVGElement): void {
  svg.querySelectorAll('path[style*="stroke:#0041c4"]').forEach((path) => {
    const style = path.getAttribute('style') ?? '';
    path.setAttribute('style', style.replace('stroke:#0041c4', 'stroke:var(--wd-edge,#0041c4)'));
  });
}

function parseWaveDromJson(source: string): WaveDromSource {
  const trimmedSource = source.trim();

  if (!trimmedSource) {
    throw new Error('Waveform spec is empty.');
  }

  try {
    return JSON.parse(trimmedSource) as WaveDromSource;
  } catch {
    throw new Error('Waveform spec must be valid JSON.');
  }
}
