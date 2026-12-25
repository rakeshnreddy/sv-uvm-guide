// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createWaveDromIndex, parseWaveDromSource, renderWaveDromToElement, scopeSkinCss } from '@/lib/wavedrom';

// WaveDrom's skin ships unscoped rules ("text{font-size:11pt;...}", ".h1{...}", ".muted{...}", ".s1{...}")
// inside the diagram's own <style>. A <style> in inline svg applies to the whole page, so every rule must be
// scoped to the diagram's own svg, or it reaches the hand-drawn svgs of a lesson with a waveform.
describe('renderWaveDromToElement skin rules', () => {
  const draw = () => {
    const outputElement = document.createElement('div');
    document.body.appendChild(outputElement);
    renderWaveDromToElement({
      index: createWaveDromIndex(),
      source: { signal: [{ name: 'clk', wave: 'p...' }, { name: 'data', wave: 'x=.x', data: ['A'] }] },
      outputElement,
    });
    const svg = outputElement.querySelector('svg') as SVGSVGElement;
    const css = Array.from(outputElement.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('');
    return { outputElement, svg, css };
  };

  it('scopes every rule of the skin to the rendered svg and keeps its specificity and declarations', () => {
    const { outputElement, svg, css } = draw();
    expect(svg.id).toMatch(/^svgcontent_\d+$/);

    const selectors = Array.from(css.matchAll(/(?:^|\})\s*([^{}]+)\{/g), (match) => match[1]);
    expect(selectors.length).toBeGreaterThan(20);
    // The class rules must not name an ancestor: the lane shapes are <use> copies, where such a rule never matches.
    expect(
      selectors.filter((s) => s !== `:where(#${svg.id}) text` && !/^\.\w+:where\(\[data-wavedrom-part\]\)$/.test(s)),
    ).toEqual([]);
    expect(css).toContain(`:where(#${svg.id}) text{font-size:11pt`);
    expect(css).toContain('.h1:where([data-wavedrom-part]){font-size:33pt');
    expect(css).toContain('.s2:where([data-wavedrom-part]){fill:none;stroke:#000;stroke-width:0.5');
    outputElement.remove();
  });

  it('matches every classed part of its own diagram and nothing in another svg', () => {
    const { outputElement, svg, css } = draw();
    const other = document.createElement('div');
    other.innerHTML = '<p class="muted">a</p><svg><text class="h1 muted">a</text><path class="s1"></path></svg>';
    document.body.appendChild(other);

    const scoped = Array.from(css.matchAll(/(?:^|\})\s*([^{}]+)\{/g), (match) => match[1]).join(',');
    expect(svg.querySelectorAll('defs .s1').length).toBeGreaterThan(0);
    const unstyled = Array.from(svg.querySelectorAll('[class], text')).filter((el) => !el.matches(scoped));
    expect(unstyled).toEqual([]);
    expect(Array.from(other.querySelectorAll('*')).filter((el) => el.matches(scoped))).toEqual([]);
    [outputElement, other].forEach((el) => el.remove());
  });

  it('paints group brackets and edges from the surface variable, with the skin blue as the fallback', () => {
    const outputElement = document.createElement('div');
    renderWaveDromToElement({
      index: createWaveDromIndex(),
      // A signal group is an array, which only the JSON form of a spec can hold.
      source: parseWaveDromSource(
        '{"signal":[["AW channel",{"name":"a","wave":"01.","node":".a"},{"name":"b","wave":"0.1","node":"..b"}]],"edge":["a~>b go"]}',
      ),
      outputElement,
    });
    const styles = Array.from(outputElement.querySelectorAll('path[style*="stroke:"]'), (path) => path.getAttribute('style') ?? '');
    expect(styles.length).toBeGreaterThanOrEqual(2);
    expect(styles.filter((style) => !style.includes('stroke:var(--wd-edge,#0041c4)'))).toEqual([]);
  });

  it('scopes each selector of a list', () => {
    expect(scopeSkinCss('text{a:b}.x, .y{c:d}', 'w')).toBe(
      ':where(#w) text{a:b}.x:where([data-wavedrom-part]),.y:where([data-wavedrom-part]){c:d}',
    );
  });
});
