"use client";

import { useTheme } from "next-themes";
import React, { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Grid, OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { useRouter, useSearchParams } from "next/navigation";

import { WebGLFallbackBoundary } from "@/components/ui/WebGLFallbackBoundary";
import { SegmentedControl } from "@/components/visual-system/SegmentedControl";
import { VisualFrame } from "@/components/visual-system/VisualFrame";
import {
  applyContainerOp,
  buildArrayInstances,
  createAssocArray,
  createDynamicArray,
  createQueue,
  declarationOf,
  encodeArrayCoordinates,
  formatAssocKey,
  formatElem,
  MAX_VISIBLE_INSTANCES,
  validateDimensions,
  type ArrayOpResult,
  type AssocArrayState,
  type ContainerOp,
  type ContainerState,
  type SvElem,
} from "@/lib/systemverilog-array-model";
import { cn } from "@/lib/utils";

import { ContainerControls, ContainerStateView, FIG_WELL, OpResultPanel } from "./DynamicStructureVisualizer";
import { fitCameraDistance, MemBlockMode, TOUCH_BUTTONS, type Bounds, type MemBlockCaseId } from "./MemBlockScene";

// ---- 3D materials ----------------------------------------------------------

/**
 * The cubes take the figure colours of the 2D strip, read from the theme tokens: an element is a multi-bit
 * value (indigo), x is rose, the element an operation just wrote is cyan and lit (it also stands higher),
 * keys and the iterator have no protected meaning (neutral; the key `key` points at stands higher).
 */
const FALLBACK = { value: 0x818cf8, unknown: 0xf43f5e, changed: 0x22d3ee, key: 0x94a3b8, iter: 0xe2e8f0, label: 0xf1f5f9, grid: 0x334155 };

/** Reads an HSL triplet token (e.g. "234 89% 72%") into a THREE colour; jsdom and SSR use the fallback. */
function tokenColour(name: string, fallback: number): THREE.Color {
  const colour = new THREE.Color(fallback);
  if (typeof window === "undefined") return colour;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = raw.match(/^([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/);
  if (m) colour.setHSL(Number(m[1]) / 360, Number(m[2]) / 100, Number(m[3]) / 100, THREE.SRGBColorSpace);
  return colour;
}

interface SceneColours {
  value: THREE.MeshStandardMaterial;
  unknown: THREE.MeshStandardMaterial;
  changed: THREE.MeshStandardMaterial;
  key: THREE.MeshStandardMaterial;
  iter: THREE.MeshStandardMaterial;
  label: string;
  grid: string;
}

/** One set of materials per theme, disposed when the theme changes. */
function useSceneColours(theme: string | undefined): SceneColours {
  const colours = useMemo(() => {
    // A cube is a lit body: on the dark well the hue's light stroke value, on the light well its pale body value
    // (DESIGN.md section 14, --fig-<hue>-body), each lit from within a little so the shaded faces keep the hue.
    const hue = (name: string, fallback: number) => tokenColour(theme === "light" ? `--fig-${name}-body` : `--fig-${name}`, fallback);
    const changed = hue("cyan", FALLBACK.changed);
    const body = (c: THREE.Color) => ({ color: c, emissive: c.clone().multiplyScalar(0.25), roughness: 0.45 });
    return {
      value: new THREE.MeshStandardMaterial(body(hue("indigo", FALLBACK.value))),
      unknown: new THREE.MeshStandardMaterial(body(hue("rose", FALLBACK.unknown))),
      changed: new THREE.MeshStandardMaterial({ color: changed, emissive: changed.clone().multiplyScalar(0.45), roughness: 0.35 }),
      key: new THREE.MeshStandardMaterial({ color: tokenColour("--fig-slate", FALLBACK.key), roughness: 0.6 }),
      iter: new THREE.MeshStandardMaterial({ color: tokenColour("--muted-foreground", FALLBACK.iter), roughness: 0.5 }),
      label: `#${tokenColour("--foreground", FALLBACK.label).getHexString(THREE.SRGBColorSpace)}`,
      grid: `#${tokenColour("--border", FALLBACK.grid).getHexString(THREE.SRGBColorSpace)}`,
    };
  }, [theme]);
  useEffect(
    () => () => {
      for (const m of [colours.value, colours.unknown, colours.changed, colours.key, colours.iter]) m.dispose?.();
    },
    [colours],
  );
  return colours;
}

const fixedColors = [0x0891b2, 0xbe185d, 0x059669, 0xb45309, 0x5b21b6, 0x4d7c0f, 0x9f1239, 0x1d4ed8];

/** Cubes sit at least this far apart; a wider label takes a wider cell, so neighbouring labels never touch. */
const PITCH = 1.5;
const ASSOC_PITCH = 2;
const LABEL_SIZE = 0.42;
/** A label's baseline over its cube's centre, and the height kept for it. */
const LABEL_RISE = 0.8;
const LABEL_ROOM = 0.5;
const LABEL_GAP = 0.25;
/** Key cubes stand high enough over the value cubes that the value's label shows between the two. */
export const ASSOC_KEY_Y = 2.1;
/** A cube in a state (just written, or the key the iterator is on) stands this much higher. */
const LIFT = 0.35;

/** An upper estimate of a label's width in scene units, from the widest IBM Plex Sans letters of each kind. */
export function labelWidth(text: string): number {
  let em = 0;
  for (const c of text) em += /[MW@%mw]/.test(c) ? 0.95 : /[A-Z&#]/.test(c) ? 0.72 : /[[\] ]/.test(c) ? 0.36 : 0.62;
  return em * LABEL_SIZE;
}

/** The x of each cube in a row centred on the origin, and the row's width. Each entry lists the labels in its cell. */
export function rowLayout(cells: string[][], pitch: number): { xs: number[]; width: number } {
  const widths = cells.map((labels) => Math.max(pitch, ...labels.map((l) => labelWidth(l) + LABEL_GAP)));
  const width = Math.max(pitch, widths.reduce((a, b) => a + b, 0));
  let left = -width / 2;
  const xs = widths.map((w) => {
    left += w;
    return left - w / 2;
  });
  return { xs, width };
}

const elementCells = (values: SvElem[]) => values.map((v, i) => [`[${i}] ${formatElem(v)}`]);
const assocCells = (state: AssocArrayState) => state.entries.map((e) => [formatAssocKey(e.key), formatElem(e.value)]);
const layoutOf = (state: ContainerState) => (state.kind === "assoc" ? rowLayout(assocCells(state), ASSOC_PITCH) : rowLayout(elementCells(state.values), PITCH));

/** Everything a container row can draw, labels and lifted cubes included, so the view does not jump when a cube lifts. */
export function rowBounds(state: ContainerState): Bounds {
  const { width } = layoutOf(state);
  const top = (state.kind === "assoc" ? ASSOC_KEY_Y : 0) + LIFT + LABEL_RISE + LABEL_ROOM;
  return { min: [-width / 2, -0.5, -0.5], max: [width / 2, top, 0.5] };
}

/** The camera looks at the cubes of an index row, and at the middle of the two tiers of an associative array. */
export const rowTarget = (kind: ContainerState["kind"]): [number, number, number] => [0, kind === "assoc" ? ASSOC_KEY_Y / 2 : 0, 0];

export const ROW_CAMERA: [number, number, number] = [2.6, 3.4, 8];
export const ROW_FOV = 50;

/** The packed/unpacked block is seen from a little higher and wider. */
export const BLOCK_CAMERA: [number, number, number] = [6, 6, 10];
export const BLOCK_FOV = 60;

/** The packed/unpacked block is centred over the origin and stands on the floor (its lowest cubes are centred at 0). */
export function blockFrame(instances: readonly { position: readonly number[] }[]): { offset: [number, number, number]; bounds: Bounds; target: [number, number, number] } {
  const max = [0, 0, 0];
  for (const { position } of instances) for (let a = 0; a < 3; a += 1) max[a] = Math.max(max[a], position[a]);
  const [x, y, z] = max;
  return {
    offset: [-x / 2, 0, -z / 2],
    bounds: { min: [-x / 2 - 0.5, -0.5, -z / 2 - 0.5], max: [x / 2 + 0.5, y + 0.5 + LIFT, z / 2 + 0.5] },
    target: [0, y / 2, 0],
  };
}

/** How far the camera stands from the target: the usual close view, or farther when the scene needs it. */
export function sceneCameraDistance(bounds: Bounds, target: readonly number[], from: readonly number[], fov: number, aspect: number): number {
  return Math.max(Math.hypot(...ROW_CAMERA), fitCameraDistance(bounds, target, from, fov, aspect));
}

/** Keeps the whole scene in view as it grows or the canvas changes shape, until the learner turns or zooms the view. */
function SceneCamera({ bounds, target, from }: { bounds: Bounds; target: [number, number, number]; from: [number, number, number] }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);
  const placed = useRef<THREE.Vector3 | null>(null);
  const width = size?.width ?? 0;
  const height = size?.height ?? 0;
  useLayoutEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera) || !width || !height) return;
    if (placed.current && placed.current.distanceTo(camera.position) > 1e-3) return;
    const at = new THREE.Vector3(...target);
    camera.position.set(...from).setLength(sceneCameraDistance(bounds, target, from, camera.fov, width / height)).add(at);
    camera.lookAt(at);
    placed.current = camera.position.clone();
    invalidate();
  }, [bounds, camera, from, height, invalidate, target, width]);
  return null;
}

/**
 * The site's own IBM Plex Sans, as WOFF because troika-three-text (behind drei's Text) cannot read WOFF2. Without a font,
 * or for a character this one lacks, troika fetches font data from cdn.jsdelivr.net. Labels hold printable ASCII only
 * (ContainerControls filters typed keys), which this latin subset covers.
 */
export const LABEL_FONT_URL = "/fonts/ibm-plex-sans/ibm-plex-sans-latin-400-normal.woff";

/**
 * Text suspends until its font arrives, for good if the font fails, and Canvas passes a suspension on to the page: without
 * a boundary here the whole sandbox, controls included, stays hidden. With it, only the label is missing.
 */
function CubeLabel({ position, colour, children }: { position: [number, number, number]; colour: string; children: string }) {
  return (
    <Suspense fallback={null}>
      <Text font={LABEL_FONT_URL} position={position} fontSize={LABEL_SIZE} color={colour} anchorX="center" anchorY="bottom">
        {children}
      </Text>
    </Suspense>
  );
}

function Cube({ position, material, label, labelColour }: { position: [number, number, number]; material: THREE.Material; label?: string; labelColour: string }) {
  return (
    <group>
      <mesh position={position} material={material}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      {label ? (
        <CubeLabel position={[position[0], position[1] + LABEL_RISE, position[2]]} colour={labelColour}>
          {label}
        </CubeLabel>
      ) : null}
    </group>
  );
}

function ElementRow3D({ values, changed = [], colours }: { values: SvElem[]; changed?: number[]; colours: SceneColours }) {
  const { xs } = rowLayout(elementCells(values), PITCH);
  return (
    <group>
      {values.map((v, i) => {
        const wrote = changed.includes(i);
        return (
          <Cube
            key={i}
            position={[xs[i], wrote ? LIFT : 0, 0]}
            material={wrote ? colours.changed : v === "X" ? colours.unknown : colours.value}
            label={`[${i}] ${formatElem(v)}`}
            labelColour={colours.label}
          />
        );
      })}
    </group>
  );
}

function AssocRow3D({ state, colours }: { state: AssocArrayState; colours: SceneColours }) {
  const { xs } = rowLayout(assocCells(state), ASSOC_PITCH);
  return (
    <group>
      {state.entries.map((e, i) => {
        const iter = e.key === state.iter;
        return (
          <group key={String(e.key)}>
            <Cube position={[xs[i], ASSOC_KEY_Y + (iter ? LIFT : 0), 0]} material={iter ? colours.iter : colours.key} label={formatAssocKey(e.key)} labelColour={colours.label} />
            <Cube position={[xs[i], 0, 0]} material={e.value === "X" ? colours.unknown : colours.value} label={formatElem(e.value)} labelColour={colours.label} />
          </group>
        );
      })}
    </group>
  );
}

function FixedArrayView({ packed, unpacked, highlightLogicalIndex, highlightColour, offset }: { packed: number[]; unpacked: number[]; highlightLogicalIndex: number | null; highlightColour: THREE.Color; offset: [number, number, number] }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const invalidate = useThree((s) => s.invalidate);
  const model = useMemo(() => buildArrayInstances({ packed, unpacked }, MAX_VISIBLE_INSTANCES, highlightLogicalIndex), [highlightLogicalIndex, packed, unpacked]);
  const geometry = useMemo(() => new THREE.BoxGeometry(0.9, 0.9, 0.9), []);
  // Without the vertexColors flag: the box has no colour attribute, and with it three.js multiplies each instance's colour by it, to black.
  const material = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.5 }), []);

  useLayoutEffect(() => {
    if (!mesh.current || typeof mesh.current.setMatrixAt !== "function") return;
    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    model.instances.forEach((instance, index) => {
      // The found bit is cyan, as in the 2D view, and stands higher, so it shows in an element of any colour.
      const highlighted = highlightLogicalIndex === instance.logicalIndex;
      const [x, y, z] = instance.position;
      matrix.makeTranslation(x, y + (highlighted ? LIFT : 0), z);
      mesh.current!.setMatrixAt(index, matrix);
      mesh.current!.setColorAt(index, highlighted ? highlightColour : color.setHex(fixedColors[instance.colorIndex]));
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
    // The canvas draws on demand, and writing to the instance buffers asks for no frame by itself.
    invalidate();
  }, [highlightColour, highlightLogicalIndex, invalidate, model]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return <instancedMesh ref={mesh} args={[geometry, material, model.instances.length]} position={offset} />;
}

// ---- 2D packed/unpacked view -------------------------------------------------

const product = (dims: number[]) => dims.reduce((a, b) => a * b, 1);

function decode(index: number, dims: number[]): number[] {
  const out = Array(dims.length).fill(0) as number[];
  let rest = index;
  for (let d = dims.length - 1; d >= 0; d -= 1) {
    out[d] = rest % dims[d];
    rest = Math.floor(rest / dims[d]);
  }
  return out;
}

const MAX_ROWS = 16;
const MAX_CELLS = 64;

/** Text/2D equivalent of the packed/unpacked cube: one row per unpacked element, packed bits MSB first. */
export function PackedArray2D({ packed, unpacked, highlight }: { packed: number[]; unpacked: number[]; highlight: number | null }) {
  const P = product(packed);
  const U = product(unpacked);
  const rows = Math.min(U, MAX_ROWS);
  const cells = Math.min(P, MAX_CELLS);
  return (
    <div className="space-y-2" data-testid="packed-2d">
      <div className="fig-stage !p-0 overflow-x-auto rounded-lg bg-[hsl(var(--fig-well))]">
        <table className="min-w-[300px] border-separate border-spacing-1 font-mono text-xs [font-variant-ligatures:none]">
          <caption className="pb-1 text-left font-sans text-xs text-muted-foreground">
            One row per unpacked element (left index varies slowest). Packed bits are drawn MSB first.
            {U > rows || P > cells ? ` Showing ${rows} of ${U} rows and ${cells} of ${P} bits per row.` : ""}
          </caption>
          <tbody>
            {Array.from({ length: rows }, (_, u) => {
              const uc = decode(u, unpacked);
              return (
                <tr key={u}>
                  <th scope="row" className="whitespace-nowrap pr-2 text-left font-normal text-muted-foreground">
                    my_array{uc.map((c) => `[${c}]`).join("")}
                  </th>
                  {Array.from({ length: cells }, (_, k) => {
                    const p = P - 1 - k;
                    const pc = decode(p, packed);
                    const logical = u * P + p;
                    const hit = highlight === logical;
                    return (
                      <td
                        key={k}
                        aria-label={hit ? `my_array${uc.map((c) => `[${c}]`).join("")}${pc.map((c) => `[${c}]`).join("")}, logical bit ${logical}, highlighted` : undefined}
                        className={cn(
                          "rounded border px-1 text-center",
                          hit ? "border-fig-cyan bg-fig-cyan-fill font-bold text-foreground" : "border-fig-indigo bg-fig-indigo-fill text-foreground",
                        )}
                      >
                        {pc.map((c) => `[${c}]`).join("")}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- Main component -------------------------------------------------------------

type Mode = "dynamic" | "queue" | "assoc" | "fixed" | "mem";

const sceneParamToMode: Record<string, Mode> = {
  "dynamic-array": "dynamic",
  queue: "queue",
  associative: "assoc",
  "packed-matrix": "fixed",
  "fixed-array": "fixed",
  "mem-block": "mem",
};
const modeToSceneParam: Record<Mode, string> = { dynamic: "dynamic-array", queue: "queue", assoc: "associative", fixed: "packed-matrix", mem: "mem-block" };

function detectWebGL(): boolean {
  if (typeof window === "undefined" || !("WebGLRenderingContext" in window)) return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const initialContainers = () => ({
  dynamic: createDynamicArray("dyn_array", "int", [10, 20, 30]),
  queue: createQueue("q", "int", null, [10, 20, 30]),
  assoc: createAssocArray("aa", "int", "string", [["banana", 8], ["apple", 5], ["Cherry", 3]]),
});

const ASSUMPTIONS = [
  "Container operations use the same tested model as the container lab (§7.5, §7.8–§7.10).",
  "The cube layout is a picture of index order, not of simulator memory: the LRM defines iteration and assignment order, not storage layout.",
  "Large packed/unpacked shapes are capped for rendering; the logical bit numbering stays exact.",
  "Memory block: every select is evaluated by the same tested model as the array select explorer: §7.4.4 (unpacked indices first, then packed; the rightmost dimension varies fastest), §7.4.5 and Table 7-1 (an invalid unpacked index reads 'x for logic, '0 for bit) and §11.5.1 (invalid packed selects).",
  "Memory block: the lanes touch and the drawers sit apart because §7.4.1 guarantees a packed array is a contiguous set of bits and says an unpacked array may or may not be. The gaps are not a storage layout; a tool may store the drawers contiguously.",
  "Memory block: §7.4.5 lets a tool warn on an invalid index into an unpacked array; the scene shows the read value the standard defines. (§11.5.1 NOTE 2 says a bit-select or part-select index outside the declared range may be flagged as a compile-time error: that covers packed selects, not mem[16].)",
  "Memory block: the 3D view labels drawers and lanes but not every byte; the text view beside it carries every byte value.",
];

interface SystemVerilog3DVisualizerProps {
  className?: string;
  /** Height of the 3D viewport. */
  height?: string | number;
  initialScene?: string;
  /** Mirror the selected scene into ?scene=… (for the standalone route). Pass false inside lessons. */
  syncSceneToUrl?: boolean;
  /** Memory block scene only: the select chip to start on (default mem[5]). */
  initialMemCase?: MemBlockCaseId;
}

export function SystemVerilog3DVisualizer({ className, height = 420, initialScene, syncSceneToUrl = true, initialMemCase }: SystemVerilog3DVisualizerProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const colours = useSceneColours(resolvedTheme);

  const [mode, setMode] = useState<Mode>(() => {
    const q = syncSceneToUrl ? searchParams?.get("scene") : null;
    if (q && sceneParamToMode[q]) return sceneParamToMode[q];
    if (initialScene && sceneParamToMode[initialScene]) return sceneParamToMode[initialScene];
    return "dynamic";
  });
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [viewChoice, setViewChoice] = useState<"3d" | "2d" | null>(null);
  const view = viewChoice ?? (webgl ? "3d" : "2d");

  const [containers, setContainers] = useState(initialContainers);
  const [lastResult, setLastResult] = useState<ArrayOpResult | null>(null);

  const [packedDims, setPackedDims] = useState<number[]>([4]);
  const [unpackedDims, setUnpackedDims] = useState<number[]>([2]);
  const [highlightP, setHighlightP] = useState<number[]>([0]);
  const [highlightU, setHighlightU] = useState<number[]>([0]);
  const [activeHighlight, setActiveHighlight] = useState<number | null>(null);
  const [findMessage, setFindMessage] = useState("");
  const fixedModel = useMemo(() => buildArrayInstances({ packed: packedDims, unpacked: unpackedDims }, MAX_VISIBLE_INSTANCES), [packedDims, unpackedDims]);

  useEffect(() => {
    setWebgl(detectWebGL());
  }, []);

  useEffect(() => {
    if (!syncSceneToUrl) return;
    const sp = new URLSearchParams(searchParams?.toString() || "");
    const expected = modeToSceneParam[mode];
    if (sp.get("scene") !== expected) {
      if (mode === "dynamic") sp.delete("scene");
      else sp.set("scene", expected);
      router.replace(`?${sp.toString()}`, { scroll: false });
    }
  }, [mode, router, searchParams, syncSceneToUrl]);

  useEffect(() => setHighlightP(Array(packedDims.length).fill(0)), [packedDims.length]);
  useEffect(() => setHighlightU(Array(unpackedDims.length).fill(0)), [unpackedDims.length]);

  const current: ContainerState | null = mode === "fixed" || mode === "mem" ? null : containers[mode];

  const kind = current?.kind;
  const block = useMemo(() => blockFrame(fixedModel.instances), [fixedModel]);
  const bounds = useMemo(() => (current ? rowBounds(current) : block.bounds), [block, current]);
  const target = useMemo(() => (kind ? rowTarget(kind) : block.target), [block, kind]);

  const run = (op: ContainerOp) => {
    if (!current) return;
    const r = applyContainerOp(current, op);
    const after = r.after;
    setContainers((c) => {
      if (after.kind === "dynamic") return { ...c, dynamic: after };
      if (after.kind === "queue") return { ...c, queue: after };
      return { ...c, assoc: after };
    });
    setLastResult(r);
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setLastResult(null);
  };

  const findBit = () => {
    const logical = encodeArrayCoordinates({ packed: packedDims, unpacked: unpackedDims }, { packed: highlightP, unpacked: highlightU });
    setActiveHighlight(logical);
    setFindMessage(
      logical === null
        ? "✕ That index is outside the declared dimensions."
        : `Highlighted logical bit ${logical}: my_array${highlightU.map((c) => `[${c}]`).join("")}${highlightP.map((c) => `[${c}]`).join("")}, unpacked indices first, then packed (§7.4.4).`,
    );
  };

  const setDim = (which: "packed" | "unpacked", i: number, value: number) => {
    const list = which === "packed" ? [...packedDims] : [...unpackedDims];
    list[i] = value;
    const v = validateDimensions(which === "packed" ? { packed: list, unpacked: unpackedDims } : { packed: packedDims, unpacked: list });
    if (which === "packed") setPackedDims(v.packed);
    else setUnpackedDims(v.unpacked);
    setActiveHighlight(null);
    setFindMessage("");
  };

  const declaration = `logic ${packedDims.map((d) => `[${d - 1}:0]`).join("")} my_array ${unpackedDims.map((d) => `[${d}]`).join("")};`;
  const stateSummary =
    mode === "fixed"
      ? `${declaration} ${fixedModel.logicalInstanceCount} logical bits`
      : current?.kind === "assoc"
        ? `${current.name}: ${current.entries.map((e) => `${formatAssocKey(e.key)}=${formatElem(e.value)}`).join(", ") || "empty"}`
        : current
          ? `${current.name}: ${current.values.map(formatElem).join(", ") || "empty"}`
          : "";

  const numberInput =
    "h-9 w-14 rounded-md border border-border bg-background px-1.5 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const twoD =
    mode === "fixed" ? (
      <PackedArray2D packed={packedDims} unpacked={unpackedDims} highlight={activeHighlight} />
    ) : current ? (
      // The same strip as the container lab; it is the focal part. When the grid has two columns (656 px: two 320 px
      // columns and the gap) the strip is drawn a size larger, to suit the wider screen. In either layout the well hugs
      // the strip.
      <div className="[@container(min-width:656px)]:[zoom:1.25]">
        <ContainerStateView state={current} result={lastResult} focus={view === "2d"} />
      </div>
    ) : null;

  return (
    <VisualFrame
      label="SystemVerilog array sandbox"
      eyebrow="Sandbox"
      title="Array sandbox: 3D picture, 2D truth"
      summary="Drive each structure and watch it in 3D, or switch to the 2D view, which shows exactly the same state as text."
      fidelity="model"
      assumptions={ASSUMPTIONS}
      className={cn("fig-panel !overflow-visible bg-card", className)}
    >
      <div data-testid="sv-3d-visualizer" className="space-y-4">
        <div className={cn("space-y-4", TOUCH_BUTTONS)}>
          <SegmentedControl
            label="Structure"
            options={[
              { value: "dynamic" as const, label: "Dynamic array" },
              { value: "queue" as const, label: "Queue" },
              { value: "assoc" as const, label: "Associative array" },
              { value: "fixed" as const, label: "Packed / unpacked" },
              { value: "mem" as const, label: "Memory block" },
            ]}
            value={mode}
            onChange={switchMode}
          />
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl
              label="View"
              options={[
                { value: "3d" as const, label: "3D", disabled: webgl === false },
                { value: "2d" as const, label: "2D / text" },
              ]}
              value={view}
              onChange={setViewChoice}
            />
            {webgl === false ? <p className="text-xs text-muted-foreground">3D needs WebGL, which is unavailable here. The 2D view shows the same state.</p> : null}
          </div>
        </div>

        {mode === "mem" ? (
          <MemBlockMode view={view} height={height} initialCase={initialMemCase} />
        ) : (
          <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] [container-type:inline-size]">
            <div
              data-testid="sv-3d-viewport"
              role={view === "3d" ? "img" : undefined}
              aria-label={view === "3d" ? `3D view. ${stateSummary}` : undefined}
              data-fig-art=""
              data-fig-focus={view === "3d" ? "cubes" : undefined}
              className={cn(
                "relative min-w-0 overflow-hidden rounded-xl",
                FIG_WELL,
                // The 3D screen and the 2D screen are the same recessed well. Only the canvas needs the tall box: in 2D the
                // well takes its strip's height and sits at the top of its row, as the container lab's wells do.
                view === "3d" ? "!p-0 cursor-move" : mode === "fixed" ? "!p-3" : "!p-3 self-start",
              )}
              style={view === "3d" ? { height } : undefined}
            >
              {view === "3d" ? (
                <WebGLFallbackBoundary fallback={<div className="h-full overflow-auto bg-background p-3">{twoD}</div>}>
                  {/* A container row: close enough that it fills the screen, a little to the right so the side faces show,
                      light from the top left. The packed/unpacked block keeps its own wider view. */}
                  <Canvas
                    key={mode === "fixed" ? "block" : "row"}
                    camera={mode === "fixed" ? { position: BLOCK_CAMERA, fov: BLOCK_FOV } : { position: ROW_CAMERA, fov: ROW_FOV }}
                    dpr={[1, 1.5]}
                    frameloop="demand"
                  >
                    <ambientLight intensity={0.7} />
                    <directionalLight position={[-5, 10, 7.5]} intensity={1.1} />
                    {/* The floor sits under the cubes (their centres are at 0), so they stand on it instead of being cut by it. */}
                    <Grid position={[0, -0.5, 0]} args={[50, 50]} cellColor={colours.grid} sectionColor={colours.grid} fadeDistance={24} infiniteGrid />
                    <OrbitControls key={`orbit-${mode}`} makeDefault dampingFactor={0.1} target={target} />
                    <SceneCamera key={mode} bounds={bounds} target={target} from={mode === "fixed" ? BLOCK_CAMERA : ROW_CAMERA} />
                    {mode === "dynamic" ? <ElementRow3D values={containers.dynamic.values} changed={lastResult?.changedIndices} colours={colours} /> : null}
                    {mode === "queue" ? <ElementRow3D values={containers.queue.values} changed={lastResult?.changedIndices} colours={colours} /> : null}
                    {mode === "assoc" ? <AssocRow3D state={containers.assoc} colours={colours} /> : null}
                    {mode === "fixed" ? <FixedArrayView packed={packedDims} unpacked={unpackedDims} highlightLogicalIndex={activeHighlight} highlightColour={colours.changed.color} offset={block.offset} /> : null}
                  </Canvas>
                </WebGLFallbackBoundary>
              ) : (
                twoD
              )}
            </div>

            <div className="min-w-0 space-y-3">
              {current ? (
                <>
                  <p className="font-mono text-xs text-muted-foreground [font-variant-ligatures:none]">{declarationOf(current)}</p>
                  <ContainerControls key={mode} state={current} onRun={run} />
                  <div aria-live="polite" className="rounded-xl border border-border bg-card p-3">
                    {lastResult ? <OpResultPanel result={lastResult} elemType={current.elemType} /> : <p className="text-sm text-muted-foreground">Run an operation to see its code, result and rule.</p>}
                  </div>
                </>
              ) : (
                <div className="space-y-3 text-sm">
                  <p className="font-mono text-xs text-foreground [font-variant-ligatures:none]">{declaration}</p>
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground">Packed dimensions (before the name)</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {packedDims.map((d, i) => (
                        <input key={i} aria-label={`Packed dimension ${i + 1} size`} type="number" min={1} max={64} value={d} onChange={(e) => setDim("packed", i, Number(e.target.value))} className={numberInput} />
                      ))}
                      <button type="button" disabled={packedDims.length >= 3} onClick={() => setPackedDims([...packedDims, 2])} className="h-9 rounded-md border border-border/70 px-2 text-xs hover:bg-muted disabled:opacity-40" aria-label="Add packed dimension">
                        +
                      </button>
                      <button type="button" disabled={packedDims.length <= 1} onClick={() => setPackedDims(packedDims.slice(0, -1))} className="h-9 rounded-md border border-border/70 px-2 text-xs hover:bg-muted disabled:opacity-40" aria-label="Remove packed dimension">
                        −
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">Unpacked dimensions (after the name)</p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {unpackedDims.map((d, i) => (
                        <input key={i} aria-label={`Unpacked dimension ${i + 1} size`} type="number" min={1} max={64} value={d} onChange={(e) => setDim("unpacked", i, Number(e.target.value))} className={numberInput} />
                      ))}
                      <button type="button" disabled={unpackedDims.length >= 3} onClick={() => setUnpackedDims([...unpackedDims, 2])} className="h-9 rounded-md border border-border/70 px-2 text-xs hover:bg-muted disabled:opacity-40" aria-label="Add unpacked dimension">
                        +
                      </button>
                      <button type="button" disabled={unpackedDims.length <= 1} onClick={() => setUnpackedDims(unpackedDims.slice(0, -1))} className="h-9 rounded-md border border-border/70 px-2 text-xs hover:bg-muted disabled:opacity-40" aria-label="Remove unpacked dimension">
                        −
                      </button>
                    </div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted p-3 text-xs text-foreground">
                    <p className="font-semibold">The one rule (§7.4.4)</p>
                    <p className="mt-1">
                      You write the unpacked indices first, then the packed ones: <code className="font-mono">my_array{unpackedDims.map((_, i) => `[u${i + 1}]`).join("")}{packedDims.map((_, i) => `[p${i + 1}]`).join("")}</code>. In that list the rightmost index varies fastest, and every packed dimension varies faster than every unpacked one.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground">Find a bit by index</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {highlightU.map((v, i) => (
                        <label key={`u${i}`} className="flex items-center gap-1">
                          u{i + 1}
                          <input aria-label={`Unpacked index ${i + 1}`} type="number" value={v} onChange={(e) => setHighlightU(highlightU.map((x, j) => (j === i ? Number(e.target.value) : x)))} className={numberInput} />
                        </label>
                      ))}
                      {highlightP.map((v, i) => (
                        <label key={`p${i}`} className="flex items-center gap-1">
                          p{i + 1}
                          <input aria-label={`Packed index ${i + 1}`} type="number" value={v} onChange={(e) => setHighlightP(highlightP.map((x, j) => (j === i ? Number(e.target.value) : x)))} className={numberInput} />
                        </label>
                      ))}
                    </div>
                    <button type="button" onClick={findBit} className="min-h-10 rounded-lg border border-border px-3 text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      Find bit
                    </button>
                    <p className="text-xs text-muted-foreground" aria-live="polite">
                      {findMessage || `${fixedModel.logicalInstanceCount.toLocaleString()} logical bits${fixedModel.truncated ? ` (3D preview capped at ${fixedModel.instances.length.toLocaleString()})` : ""}.`}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </VisualFrame>
  );
}

export default SystemVerilog3DVisualizer;
