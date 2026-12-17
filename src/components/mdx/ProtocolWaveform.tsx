'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { WaveDromSurfaceStyle } from './WaveDromSurfaceStyle';
import {
  createWaveDromIndex,
  parseWaveDromSource,
  renderWaveDromToElement,
  type WaveDromSource,
} from '@/lib/wavedrom';

interface ProtocolWaveformProps {
  spec: WaveDromSource | string;
  title?: string;
  caption?: React.ReactNode;
  ariaLabel?: string;
  legend?: React.ReactNode;
  notes?: React.ReactNode;
  className?: string;
}

const FALLBACK_HEADING = 'Unable to render timing diagram.';

// The lesson asks the reader to compare these columns, numbered from zero.
// The upper bound is exclusive. Leave other uses of the viewer unmarked.
const SAMPLE_WINDOWS = new Map<string, readonly [number, number]>([
  ['AHB Basic Pipelining', [2, 3]],
  ['Wait-State Insertion', [2, 4]],
  ['Two-Cycle ERROR Response', [3, 5]],
  ['AXI VALID/READY handshake: one transfer', [1, 4]],
  ['Complete AXI write transaction', [5, 6]],
  ['Complete AXI read transaction', [3, 6]],
]);

// Read WaveDrom's own grid, including the label gutter. No layout measurement
// is possible while the two introductory diagrams are inside closed details.
function markSampleWindow(output: HTMLElement, columns?: readonly [number, number]) {
  output.style.removeProperty('--sample-start');
  output.style.removeProperty('--sample-width');
  if (!columns) return;
  const origin = output.querySelector<SVGGElement>('g[id^="lanes_"]')?.transform?.baseVal[0]?.matrix.e;
  const grid = output.querySelectorAll<SVGLineElement>('g[id^="gmarks_"] line[id^="gmark_"]');
  // Half-pixel ticks blend into the screen. Keep the skin's stroke colour.
  grid.forEach((tick) => tick.setAttribute('stroke-width', '1'));
  const from = grid[columns[0]]?.x1?.baseVal.value;
  const to = grid[columns[1]]?.x1?.baseVal.value;
  if (origin === undefined || from === undefined || to === undefined) return;
  output.style.setProperty('--sample-start', `${origin + from}px`);
  output.style.setProperty('--sample-width', `${to - from}px`);
}

export function ProtocolWaveform({
  spec,
  title,
  caption,
  ariaLabel,
  legend,
  notes,
  className,
}: ProtocolWaveformProps) {
  const sampleWindow = SAMPLE_WINDOWS.get(title ?? '');
  // This address spans three cycles, so it already fits at the native pitch.
  const widenColumns = sampleWindow && title !== 'AXI VALID/READY handshake: one transfer';
  const outputRef = useRef<HTMLDivElement>(null);
  const waveformIndexRef = useRef<number | null>(null);

  if (waveformIndexRef.current === null) {
    waveformIndexRef.current = createWaveDromIndex();
  }

  const titleId = useId();
  const captionId = useId();
  const legendId = useId();
  const notesId = useId();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const outputElement = outputRef.current;
    if (!outputElement) {
      return;
    }

    try {
      const source = parseWaveDromSource(spec);
      renderWaveDromToElement({
        index: waveformIndexRef.current ?? 0,
        // One 40 px column crowds NONSEQ, ERROR and the AXI addresses.
        // WaveDrom can widen time without scaling text or the signal rows.
        source: widenColumns && !source.config?.hscale ? { ...source, config: { ...source.config, hscale: 2 } } : source,
        outputElement,
      });
      markSampleWindow(outputElement, sampleWindow);
      setErrorMessage(null);
    } catch (error) {
      outputElement.replaceChildren();
      setErrorMessage(error instanceof Error ? error.message : 'Unknown waveform render error.');
    }
  }, [spec, sampleWindow, widenColumns]);

  const describedBy = [caption ? captionId : null, legend ? legendId : null, notes ? notesId : null]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <figure
      className={cn(
        'glass-liquid fig-panel not-prose my-8',
        className,
      )}
      data-testid="protocol-waveform"
    >
      {title && (
        <div className="fig-titlebar !py-4 !pl-3 !pr-2.5">
          <h3 id={titleId} className="text-h4 font-semibold text-foreground">
            {title}
          </h3>
        </div>
      )}

      <div className="bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] px-2 py-5 sm:px-5">
        <WaveDromSurfaceStyle />
        <div className="relative rounded-xl shadow-[0_5px_10px_-5px_hsl(var(--fig-obj-shadow))]">
          {!errorMessage && (
            // The screen rim stays in place as the sampling brackets scroll with their columns.
            <div data-fig-focus="timing" className="pointer-events-none absolute inset-0 rounded-xl border [--fig-rim:var(--foreground)] border-[hsl(var(--fig-rim))]" />
          )}
          <div
            data-wavedrom-surface=""
            className={cn(
              'overflow-x-auto rounded-xl border border-border px-1 sm:px-3',
              'shadow-[inset_0_2px_5px_hsl(var(--fig-obj-shadow)),0_1px_0_hsl(var(--fig-obj-highlight))]',
              // The error note sits on the card; the drawn diagram sits on the always-dark code surface.
              errorMessage ? 'bg-card py-4' : 'bg-code-surface',
            )}
          >
            <div
              ref={outputRef}
              aria-describedby={describedBy}
              aria-label={title ? ariaLabel : ariaLabel ?? title ?? 'Protocol timing diagram'}
              aria-labelledby={title && !ariaLabel ? titleId : undefined}
              className={cn(
                'relative mx-auto w-max py-4 [&_svg]:block [&_svg]:h-auto [&_svg]:max-w-none',
                // Brackets in the screen margin leave the actual traces clear.
                'before:absolute before:top-1.5 before:left-[var(--sample-start)] before:h-1.5 before:w-[var(--sample-width)] before:rounded-t-sm before:border-x-2 before:border-t-2 before:border-code-foreground',
                'after:absolute after:bottom-1.5 after:left-[var(--sample-start)] after:h-1.5 after:w-[var(--sample-width)] after:rounded-b-sm after:border-x-2 after:border-b-2 after:border-code-foreground',
                '[&:not([style*="--sample-width"])]:before:hidden [&:not([style*="--sample-width"])]:after:hidden',
                errorMessage ? 'hidden' : 'block',
              )}
              role="img"
            />

            {errorMessage && (
              <div
                aria-live="polite"
                className="min-w-[20rem] rounded-lg border border-warning bg-warning-subtle p-4 text-sm text-foreground"
                data-testid="protocol-waveform-error"
                role="status"
              >
                <p className="font-semibold text-foreground">{FALLBACK_HEADING}</p>
                <p className="mt-1 text-muted-foreground">
                  Check the WaveDrom spec and try again.
                </p>
                <p className="mt-3 font-mono text-label text-foreground">{errorMessage}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {(caption || legend || notes) && (
        <figcaption className="border-t border-border bg-card px-5 py-4 text-sm text-foreground/85 xl:max-[1376px]:px-3 xl:max-[1376px]:text-xs xl:max-[1376px]:tracking-tight">
          {caption && (
            <p id={captionId} className="leading-6">
              {caption}
            </p>
          )}

          {legend && (
            <div
              id={legendId}
              className={cn(
                'rounded-lg border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] p-3 shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]',
                caption ? 'mt-3' : undefined,
              )}
            >
              <p className="text-label font-medium text-subtle">
                Legend
              </p>
              <div className="mt-2 text-sm text-foreground">{legend}</div>
            </div>
          )}

          {notes && (
            <div
              id={notesId}
              className={cn(
                'rounded-lg border border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] p-3 shadow-[inset_0_2px_4px_-2px_hsl(var(--fig-obj-shadow))]',
                caption || legend ? 'mt-3' : undefined,
              )}
            >
              <p className="text-label font-medium text-subtle">
                Notes
              </p>
              <div className="mt-2 text-sm text-foreground">{notes}</div>
            </div>
          )}
        </figcaption>
      )}
    </figure>
  );
}

export type { WaveDromSource as ProtocolWaveformSpec };

export default ProtocolWaveform;
