"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";

import type { Diagram, DiagramEdge, DiagramNode, Step } from "@/content/types";
import { Icon } from "@/components/icon";
import { toneBg } from "@/lib/tones";
import { cn } from "@/lib/utils";

/**
 * Lessons place nodes on a 160 × 90 canvas. We draw it with a little padding
 * so nodes near the edge never get clipped, and keep the SVG and the HTML
 * nodes on exactly the same coordinate system.
 */
const W = 160;
const H = 90;
const PAD_X = 14;
const PAD_Y = 7;
const VIEW_W = W + PAD_X * 2;
const VIEW_H = H + PAD_Y * 2;

type Point = { x: number; y: number };

/** A gentle curve between two points; `bend` pushes the middle sideways. */
function edgePath(a: Point, b: Point, bend = 0) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * bend;
  const cy = my + (dx / len) * bend;
  return { d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`, mid: { x: (mx + cx) / 2, y: (my + cy) / 2 } };
}

const pairKey = (a: string, b: string) => [a, b].sort().join("|");

type Props = {
  diagram: Diagram;
  focus?: Step["focus"];
  /** Changes on every step so animations restart. */
  stepKey: string;
  className?: string;
};

export function FlowDiagram({ diagram, focus, stepKey, className }: Props) {
  const nodeById = useMemo(() => new Map(diagram.nodes.map((n) => [n.id, n])), [diagram.nodes]);

  const flows = useMemo(() => focus?.flow ?? [], [focus?.flow]);
  const activeEdges = useMemo(() => new Set(flows.map(([a, b]) => pairKey(a, b))), [flows]);
  const activeNodes = useMemo(() => {
    const set = new Set(focus?.nodes ?? []);
    flows.forEach(([a, b]) => {
      set.add(a);
      set.add(b);
    });
    return set;
  }, [focus?.nodes, flows]);

  const hasFocus = activeNodes.size > 0;
  const edgeFor = (a: string, b: string) => diagram.edges.find((e) => pairKey(e.from, e.to) === pairKey(a, b));

  return (
    <div
      className={cn(
        "@container relative w-full overflow-hidden rounded-xl border border-line bg-paper-2 bg-grid",
        className,
      )}
      style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
      role="img"
      aria-label={`Diagram: ${diagram.nodes.map((n) => n.label).join(", ")}${focus?.note ? `. ${focus.note}` : ""}`}
    >
      <svg viewBox={`${-PAD_X} ${-PAD_Y} ${VIEW_W} ${VIEW_H}`} className="absolute inset-0 size-full" aria-hidden>
        {diagram.edges.map((edge) => (
          <Edge
            key={`${edge.from}-${edge.to}`}
            edge={edge}
            from={nodeById.get(edge.from)}
            to={nodeById.get(edge.to)}
            active={activeEdges.has(pairKey(edge.from, edge.to))}
            dimmed={hasFocus && !activeEdges.has(pairKey(edge.from, edge.to))}
          />
        ))}

        {/* Packets travelling along the active edges, staggered so they read as a sequence. */}
        <g key={stepKey}>
          {flows.map(([a, b], i) => {
            const edge = edgeFor(a, b);
            const from = nodeById.get(a);
            const to = nodeById.get(b);
            if (!edge || !from || !to) return null;
            const reversed = edge.from !== a;
            const { d } = edgePath(from, to, reversed ? -(edge.curve ?? 0) : (edge.curve ?? 0));
            const duration = 1.4;
            const gap = 0.35;
            const cycle = Math.max(flows.length * gap + duration, 2.4);
            return (
              <circle
                key={`${a}-${b}-${i}`}
                r="1.35"
                fill="var(--rust)"
                stroke="var(--ink)"
                strokeWidth="0.35"
                opacity="0"
              >
                <animateMotion
                  path={d}
                  dur={`${cycle}s`}
                  begin={`${i * gap}s`}
                  repeatCount="indefinite"
                  keyPoints="0;1;1"
                  keyTimes={`0;${(duration / cycle).toFixed(3)};1`}
                  calcMode="spline"
                  keySplines="0.4 0 0.2 1; 0 0 1 1"
                />
                <animate
                  attributeName="opacity"
                  dur={`${cycle}s`}
                  begin={`${i * gap}s`}
                  repeatCount="indefinite"
                  values="0;1;1;0;0"
                  keyTimes={`0;0.04;${((duration * 0.92) / cycle).toFixed(3)};${(duration / cycle).toFixed(3)};1`}
                />
              </circle>
            );
          })}
        </g>
      </svg>

      {diagram.nodes.map((node) => (
        <Node
          key={node.id}
          node={node}
          active={activeNodes.has(node.id)}
          dimmed={hasFocus && !activeNodes.has(node.id)}
        />
      ))}

      <AnimatePresence mode="wait">
        {focus?.note && (
          <motion.p
            key={focus.note}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute bottom-[3cqw] left-[3cqw] max-w-[70%] rounded-md border-[0.8px] border-ink bg-sheet px-2 py-1 text-[clamp(9px,1.35cqw,12px)] font-semibold shadow-pop-sm"
          >
            {focus.note}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Edge({
  edge,
  from,
  to,
  active,
  dimmed,
}: {
  edge: DiagramEdge;
  from?: DiagramNode;
  to?: DiagramNode;
  active: boolean;
  dimmed: boolean;
}) {
  if (!from || !to) return null;
  const { d, mid } = edgePath(from, to, edge.curve ?? 0);

  return (
    <g className="transition-opacity duration-500 ease-soft" opacity={dimmed ? 0.35 : 1}>
      <path
        d={d}
        fill="none"
        stroke={active ? "var(--ink)" : "var(--line-strong)"}
        strokeWidth={active ? 0.55 : 0.4}
        strokeDasharray={edge.dashed || active ? "2 2" : undefined}
        strokeLinecap="round"
        className={cn("transition-[stroke] duration-500", active && "animate-dash")}
      />
      {edge.label && (
        <g transform={`translate(${mid.x} ${mid.y})`}>
          <rect
            x={-edge.label.length * 0.85 - 1.6}
            y={-2.5}
            width={edge.label.length * 1.7 + 3.2}
            height={5}
            rx={1.2}
            fill="var(--sheet)"
            stroke={active ? "var(--ink)" : "var(--line)"}
            strokeWidth="0.3"
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="2.7"
            fontWeight={600}
            fill={active ? "var(--ink)" : "var(--muted)"}
            fontFamily="var(--font-mono)"
          >
            {edge.label}
          </text>
        </g>
      )}
    </g>
  );
}

function Node({ node, active, dimmed }: { node: DiagramNode; active: boolean; dimmed: boolean }) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${((node.x + PAD_X) / VIEW_W) * 100}%`, top: `${((node.y + PAD_Y) / VIEW_H) * 100}%` }}
    >
      <div
        className={cn(
          "flex w-max min-w-[12cqw] max-w-[19cqw] items-center @max-[480px]:max-w-[25cqw] gap-[1cqw] rounded-[1.2cqw] border-[0.8px] border-ink px-[1.1cqw] py-[0.9cqw] shadow-pop-sm transition-[opacity,transform,filter] duration-500 ease-soft",
          toneBg[node.tone ?? "paper"],
          active && "scale-[1.06] animate-pulse-ring",
          dimmed && "opacity-45 saturate-50",
        )}
      >
        <span className="grid size-[3.6cqw] min-h-4 min-w-4 shrink-0 place-items-center rounded-[0.8cqw] border-[0.8px] border-ink bg-sheet">
          <Icon name={node.icon} className="size-[2.2cqw] min-h-2.5 min-w-2.5" strokeWidth={2.2} />
        </span>
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="truncate text-[clamp(7.5px,1.5cqw,13px)] font-bold">{node.label}</span>
          {node.sub && (
            <span className="truncate text-[clamp(6.5px,1.15cqw,10.5px)] text-ink-2/75 @max-[420px]:hidden">
              {node.sub}
            </span>
          )}
        </span>
      </div>
    </div>
  );
}
