"use client";

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import SimplifiedUvmDiagram from './SimplifiedUvmDiagram';
import { verificationStackLinks } from './verification-stack-links';

const well =
  'border-border bg-card bg-[linear-gradient(hsl(var(--fig-well)),hsl(var(--fig-well)))] shadow-[inset_0_2px_5px_-3px_hsl(var(--fig-obj-shadow))]';

const layer =
  'rounded-[14px] border border-fig-amber bg-card bg-[linear-gradient(hsl(var(--fig-amber-body)/calc(var(--fig-obj-top)*0.4)),hsl(var(--fig-amber-body)/calc(var(--fig-obj-bottom)*0.4)))] shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_3px_7px_-4px_hsl(var(--fig-obj-shadow))]';

// The overview is an external image. Give its existing alt text a caption
// band and a containment sketch behind it if the browser cannot decode it.
function StackOverview() {
  return (
    <div className={`relative overflow-hidden rounded-2xl border ${well}`}>
      <div className="absolute inset-x-[7%] bottom-[8%] top-[38%] sm:top-[23%]">
        <div className={`${layer} h-full px-[5%] pb-[2%] pt-[4%]`}>
          <div className={`${layer} grid h-full grid-cols-3 gap-[5%] px-[5%] pb-[2%] pt-[5%]`}>
            <div className={`${layer} flex items-stretch justify-center gap-[8%] p-[10%]`}>
              <span className="w-1/5 rounded-sm border-2 border-fig-amber" />
              <span className="w-1/5 rounded-sm border-2 border-fig-amber" />
              <span className="w-1/5 rounded-sm border-2 border-fig-amber" />
            </div>
            <div className={`${layer} flex flex-col justify-evenly px-[20%]`}>
              <span className="border-t-2 border-fig-amber" />
              <span className="border-t-2 border-fig-amber" />
            </div>
            <div className={`${layer} grid grid-cols-3 gap-[10%] p-[10%]`}>
              {Array.from({ length: 6 }, (_, i) => <span className="rounded-sm border border-fig-amber" key={i} />)}
            </div>
          </div>
        </div>
      </div>
      <Image
        src="/visuals/uvm-architecture.svg"
        alt="Simplified UVM architecture overview: test, environment, agents, scoreboard and coverage"
        width={960}
        height={480}
        className="relative block aspect-[2/1] w-full text-center text-sm text-foreground before:absolute before:inset-x-0 before:top-0 before:bg-card before:px-2 before:py-2 before:content-[attr(alt)]"
      />
    </div>
  );
}

const InteractiveUvmArchitectureDiagram: React.FC = () => {
  const flow = useMemo(
    () => verificationStackLinks.filter(link => link.componentId),
    [],
  );

  const flowMap = useMemo(() => {
    return new Map(flow.map(node => [node.id, node]));
  }, [flow]);

  // The full-page view is a link, not a flow layer: selecting it must navigate,
  // never become the active node (which used to fall back silently to node 0).
  const fullViewLink = useMemo(
    () => verificationStackLinks.find(link => link.id === 'interactive' && !link.componentId),
    [],
  );
  const pathname = usePathname();
  const showFullViewLink = Boolean(fullViewLink) && pathname !== fullViewLink?.href;

  const [activeId, setActiveId] = useState<string | null>(flow[0]?.id ?? null);

  const activeNode = useMemo(() => {
    return (activeId ? flowMap.get(activeId) : null) ?? flow[0] ?? null;
  }, [activeId, flowMap, flow]);

  const downstreamNodes = useMemo(() => {
    if (!activeNode?.next?.length) {
      return [];
    }

    return activeNode.next
      .map(nextId => flowMap.get(nextId))
      .filter((node): node is NonNullable<typeof node> => Boolean(node));
  }, [activeNode, flowMap]);

  if (!activeNode) {
    return <SimplifiedUvmDiagram />;
  }

  // my-8 matches the lazy placeholder's margin, so the page does not move when the diagram swaps in (it ends I-SV-9).
  return (
    <div className="fig-panel my-8 space-y-5 rounded-3xl">
      <section className="glass-liquid rounded-3xl border border-border p-6 xl:max-[1340px]:px-5 xl:max-[1340px]:py-4">
        <header className="mb-6">
          <p className="text-label text-foreground">Explore the verification stack</p>
          <h3 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
            See how each UVM layer hands work to the next
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Select a layer to review its responsibilities, what it feeds, and the lesson that goes deeper. This is a navigation map, not a simulation.
          </p>
        </header>

        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]">
          <ol className={`flex flex-col gap-4 rounded-2xl xl:max-[1340px]:gap-2 ${well}`} data-testid="uvm-flow-list">
            {flow.map((node, index) => {
              const isActive = node.id === activeNode.id;

              return (
                <li key={node.id} className="flex items-stretch gap-4">
                  <div className="flex flex-col items-center pt-1">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors motion-reduce:transition-none ${
                        isActive
                          ? 'border-fig-cyan-text bg-fig-cyan-fill font-bold text-fig-cyan-text'
                          : 'border-border bg-card text-muted-foreground'
                      }`}
                    >
                      {index + 1}
                    </span>
                    {index < flow.length - 1 && (
                      <span className="mt-1 h-full w-0.5 flex-1 bg-muted-foreground" aria-hidden="true" />
                    )}
                  </div>
                  <button
                    type="button"
                    data-node-id={node.id}
                    onClick={() => setActiveId(node.id)}
                    className={`flex-1 rounded-2xl border px-4 py-3 xl:max-[1340px]:px-2.5 xl:max-[1340px]:py-2 text-left transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                      isActive
                        ? 'border-primary bg-primary/[0.06] text-foreground'
                        : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground'
                    }`}
                    aria-pressed={isActive}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    <span className="text-label text-foreground">
                      {node.stage ?? 'Layer'}
                    </span>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="text-base font-semibold">{node.title}</span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform motion-reduce:transition-none ${isActive ? 'translate-x-1 text-primary' : 'text-muted-foreground'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{node.description}</p>
                  </button>
                </li>
              );
            })}
          </ol>

          <article
            data-fig-focus="selected-layer"
            className="flex flex-col justify-between rounded-2xl border border-fig-cyan-text bg-card bg-[linear-gradient(hsl(var(--fig-cyan-body)/var(--fig-obj-top)),hsl(var(--fig-cyan-body)/var(--fig-obj-bottom)))] p-6 shadow-[inset_0_1px_hsl(var(--fig-obj-highlight)),0_0_0_1.5px_hsl(var(--foreground)),0_7px_16px_-7px_hsl(var(--fig-obj-shadow)),0_0_16px_-4px_hsl(var(--fig-cyan)/var(--fig-glow))]"
            data-testid="uvm-node-detail"
          >
            <div>
              <span className="text-label font-bold text-fig-cyan-text">
                {activeNode.stage ?? 'Layer'}
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-foreground">
                {activeNode.title}
              </h3>
              <p className="mt-3 text-sm text-foreground/80">
                {activeNode.insight ?? activeNode.description}
              </p>

              {activeNode.focusAreas && activeNode.focusAreas.length > 0 && (
                <div className="mt-5">
                  <h4 className="text-sm font-semibold text-foreground">Focus areas</h4>
                  <ul className="mt-2 grid gap-2 grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]">
                    {activeNode.focusAreas.map(area => (
                      <li
                        key={area}
                        className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground/80"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {downstreamNodes.length > 0 && (
                <div className="mt-5">
                  <p className="text-label text-foreground/80">
                    Leads into
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {downstreamNodes.map(node => (
                      <span
                        key={node.id}
                        className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground"
                      >
                        {node.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild data-testid="uvm-node-cta">
                <Link href={activeNode.href}>
                  Open lesson
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              {activeNode.tip && (
                <div className="flex max-w-sm items-start gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground/80">
                  <Sparkles className="mt-0.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span>{activeNode.tip}</span>
                </div>
              )}
            </div>
          </article>
        </div>
      </section>

      <div className={`space-y-3 rounded-2xl bg-card px-3 pt-3 sm:px-4 ${showFullViewLink ? 'pb-2 sm:pb-3' : 'pb-3'}`} data-testid="uvm-quick-summary">
        <div>
          <h4 className="text-label text-muted-foreground">
            Need a quick summary?
          </h4>
          <p className="text-sm text-muted-foreground">
            The overview picture, plus one card per layer. Selecting a card updates the panel above.
          </p>
        </div>
        <StackOverview />
        <div className="grid gap-3 grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
          {flow.map(node => {
            const isActive = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                data-node-id={node.id}
                onClick={() => setActiveId(node.id)}
                aria-pressed={isActive}
                className={`flex flex-col rounded-2xl border p-4 xl:max-[1340px]:py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 motion-reduce:transition-none ${
                  isActive
                    ? 'border-primary bg-primary/[0.06] text-foreground'
                    : 'border-border bg-card hover:border-primary/50 hover:bg-muted'
                }`}
              >
                <span className="flex items-center justify-between text-sm font-semibold text-foreground">
                  {node.title}
                  <ArrowRight className={`h-4 w-4 ${isActive ? 'opacity-100' : 'opacity-60'}`} aria-hidden="true" />
                </span>
                <span className="mt-2 text-sm text-muted-foreground">{node.description}</span>
              </button>
            );
          })}
        </div>
        {showFullViewLink && fullViewLink ? (
          <Link
            href={fullViewLink.href}
            data-testid="uvm-full-view-link"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            {fullViewLink.title} (full page)
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
};

export default InteractiveUvmArchitectureDiagram;
