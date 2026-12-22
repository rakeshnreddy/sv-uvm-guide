// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createWaveDromIndex, renderWaveDromToElement } from '@/lib/wavedrom';

// WaveDrom's skin ships an unscoped "text{font-size:11pt;...font-family:Helvetica}" rule inside the
// diagram's own <style>. A <style> in inline svg applies to the whole page, so the rule must be scoped
// to the diagram's own svg, or every hand-drawn svg on a lesson with a waveform draws in 11pt Helvetica.
describe('renderWaveDromToElement skin text rule', () => {
  it('scopes the skin text rule to the rendered svg and keeps its specificity', () => {
    const outputElement = document.createElement('div');
    document.body.appendChild(outputElement);
    renderWaveDromToElement({
      index: createWaveDromIndex(),
      source: { signal: [{ name: 'clk', wave: 'p...' }] },
      outputElement,
    });

    const svg = outputElement.querySelector('svg');
    expect(svg?.id).toMatch(/^svgcontent_\d+$/);
    const css = Array.from(outputElement.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('');
    expect(css).toContain('font-size:11pt');
    // No rule that starts with a bare "text" selector is left.
    expect(css).not.toMatch(/(^|\})\s*text\s*\{/);
    expect(css).toContain(`:where(#${svg?.id}) text{font-size:11pt`);
    // The heading classes keep their own sizes (a class selector still beats the scoped type selector).
    expect(css).toContain('.h1{font-size:33pt');
    outputElement.remove();
  });
});
