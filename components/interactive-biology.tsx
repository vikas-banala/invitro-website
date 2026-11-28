"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { BIO_CAPABILITIES, type BioId, type ObjectMotionState } from "@/lib/biology";
import { CentralBioTarget } from "@/components/central-bio-target";
import { DraggableBioObject } from "@/components/draggable-bio-object";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Point = { x: number; y: number };

const HIT_RATIO = 0.36;
const MAGNET_RATIO = 0.52;
const TAP_SLOP = 10;

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function layoutForWidth(width: number) {
  const stacked = width < 720;
  const compact = width < 1024;
  const size = stacked ? 72 : compact ? 70 : 78;
  const orbit = stacked ? 0 : compact ? 214 : 292;
  const frame = stacked ? Math.min(width - 24, 360) : compact ? 520 : 654;
  return { stacked, size, orbit, frame };
}

export function InteractiveBiology() {
  const reducedMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [bounds, setBounds] = useState({ width: 654, height: 654 });
  const [completedId, setCompletedId] = useState<BioId | null>(null);
  const [nearTarget, setNearTarget] = useState(false);
  const [states, setStates] = useState<Record<BioId, ObjectMotionState>>({
    tissue: "idle",
    mushroom: "idle",
    oil: "idle",
    nano: "idle",
  });
  const [positions, setPositions] = useState<Record<BioId, Point>>({
    tissue: { x: 0, y: 0 },
    mushroom: { x: 0, y: 0 },
    oil: { x: 0, y: 0 },
    nano: { x: 0, y: 0 },
  });

  const dragRef = useRef<{
    id: BioId;
    pointerId: number;
    grab: Point;
    origin: Point;
    moved: boolean;
  } | null>(null);
  const positionsRef = useRef(positions);

  const layout = layoutForWidth(bounds.width);
  const center = useMemo<Point>(
    () => ({ x: bounds.width / 2, y: layout.stacked ? layout.size + 36 : bounds.height / 2 }),
    [bounds.height, bounds.width, layout.size, layout.stacked],
  );

  const restPositions = useMemo(() => {
    const next = {} as Record<BioId, Point>;
    BIO_CAPABILITIES.forEach((item, index) => {
      if (layout.stacked) {
        const gap = 14;
        const rowY = center.y + 168;
        const total = layout.size * 4 + gap * 3;
        const startX = (bounds.width - total) / 2;
        next[item.id] = {
          x: startX + index * (layout.size + gap),
          y: rowY,
        };
        return;
      }
      const rad = (item.angle * Math.PI) / 180;
      next[item.id] = {
        x: center.x + Math.cos(rad) * layout.orbit - layout.size / 2,
        y: center.y + Math.sin(rad) * layout.orbit - layout.size / 2,
      };
    });
    return next;
  }, [bounds.width, center.x, center.y, layout.orbit, layout.size, layout.stacked]);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      setBounds({ width: rect.width, height: rect.height });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const viewPosition = (id: BioId): Point => {
    const state = states[id];
    if (completedId === id && state !== "dragging") {
      return {
        x: center.x - layout.size / 2,
        y: center.y - layout.size / 2,
      };
    }
    if (state === "dragging" || state === "snapping") {
      return positions[id];
    }
    return restPositions[id];
  };

  const setState = (id: BioId, state: ObjectMotionState) => {
    setStates((current) => ({ ...current, [id]: state }));
  };

  const snapToCenter = (id: BioId) => {
    setCompletedId(id);
    setNearTarget(false);
    BIO_CAPABILITIES.forEach((item) => {
      if (item.id === id) {
        setState(item.id, "snapping");
        setPositions((current) => ({
          ...current,
          [id]: {
            x: center.x - layout.size / 2,
            y: center.y - layout.size / 2,
          },
        }));
        window.setTimeout(() => setState(id, "completed"), reducedMotion ? 0 : 480);
      } else {
        setState(item.id, "idle");
        setPositions((current) => ({ ...current, [item.id]: restPositions[item.id] }));
      }
    });
  };

  const returnHome = (id: BioId) => {
    setNearTarget(false);
    setState(id, "snapping");
    setPositions((current) => ({ ...current, [id]: restPositions[id] }));
    window.setTimeout(() => setState(id, "idle"), reducedMotion ? 0 : 420);
    if (completedId === id) setCompletedId(null);
  };

  const onPointerDown = (id: BioId, event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    const stage = stageRef.current;
    if (!stage) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = stage.getBoundingClientRect();
    const current = viewPosition(id);
    positionsRef.current = { ...positionsRef.current, [id]: current };
    dragRef.current = {
      id,
      pointerId: event.pointerId,
      grab: {
        x: event.clientX - rect.left - current.x,
        y: event.clientY - rect.top - current.y,
      },
      origin: { x: current.x, y: current.y },
      moved: false,
    };
    setState(id, "dragging");
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    let x = event.clientX - rect.left - drag.grab.x;
    let y = event.clientY - rect.top - drag.grab.y;
    if (distance({ x, y }, drag.origin) > TAP_SLOP) drag.moved = true;

    const magnet = layout.frame * MAGNET_RATIO * 0.5;
    const objectCenter = { x: x + layout.size / 2, y: y + layout.size / 2 };
    const dist = distance(objectCenter, center);
    const attracted = dist < magnet;

    if (attracted && !reducedMotion) {
      const pull = 1 - dist / magnet;
      x += (center.x - layout.size / 2 - x) * pull * 0.32;
      y += (center.y - layout.size / 2 - y) * pull * 0.32;
    }

    const nextPos = { x, y };
    const nextCenter = { x: x + layout.size / 2, y: y + layout.size / 2 };
    const hit = layout.frame * HIT_RATIO * 0.5;
    positionsRef.current = { ...positionsRef.current, [drag.id]: nextPos };
    setPositions((current) => ({ ...current, [drag.id]: nextPos }));
    setNearTarget(distance(nextCenter, center) < hit + 18);
  };

  const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const pos = positionsRef.current[drag.id];
    const objectCenter = { x: pos.x + layout.size / 2, y: pos.y + layout.size / 2 };
    const hit = layout.frame * HIT_RATIO * 0.5;
    const inside = distance(objectCenter, center) <= hit;
    dragRef.current = null;
    if (!drag.moved || inside) {
      snapToCenter(drag.id);
    } else {
      returnHome(drag.id);
    }
  };

  const onKeyDown = (id: BioId, event: KeyboardEvent<HTMLButtonElement>) => {
    const ids = BIO_CAPABILITIES.map((item) => item.id);
    const index = ids.indexOf(id);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = ids[(index + 1) % ids.length];
      document.querySelector<HTMLButtonElement>(`[data-id="${next}"]`)?.focus();
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = ids[(index - 1 + ids.length) % ids.length];
      document.querySelector<HTMLButtonElement>(`[data-id="${next}"]`)?.focus();
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (completedId === id) {
        returnHome(id);
      } else {
        snapToCenter(id);
      }
    }
    if (event.key === "Escape") {
      event.preventDefault();
      returnHome(id);
    }
  };

  const completed = BIO_CAPABILITIES.find((item) => item.id === completedId);
  const nodes = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];

  return (
    <div className="biology-shell">
      <div
        ref={stageRef}
        className={`biology-stage${layout.stacked ? " is-stacked" : ""}`}
      >
        <svg className="biology-frame" viewBox="0 0 654 654" aria-hidden="true">
          <circle className="orbit-line" cx="327" cy="327" r="318" />
          <circle className="orbit-line orbit-line-a" cx="327" cy="327" r="311" />
          <circle className="orbit-line orbit-line-b" cx="327" cy="327" r="292" />
          <circle className="orbit-dots" cx="327" cy="327" r="311" />
          {nodes.map((deg) => {
            const a = ((deg - 90) * Math.PI) / 180;
            return (
              <circle
                key={deg}
                className="orbit-node"
                cx={327 + Math.cos(a) * 311}
                cy={327 + Math.sin(a) * 311}
                r="7"
              />
            );
          })}
        </svg>
        <div
          className="biology-target-slot"
          style={{
            left: center.x,
            top: center.y,
          }}
        >
          <CentralBioTarget
            active={nearTarget || Boolean(completedId)}
            completedId={completedId}
            completedLabel={completed?.shortLabel}
          />
        </div>
        {BIO_CAPABILITIES.map((item) => (
          <DraggableBioObject
            key={item.id}
            capability={item}
            state={states[item.id]}
            x={viewPosition(item.id).x}
            y={viewPosition(item.id).y}
            size={layout.size}
            reducedMotion={reducedMotion}
            hidden={completedId === item.id && states[item.id] === "completed"}
            onPointerDown={(event) => onPointerDown(item.id, event)}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerEnter={() => {
              if (states[item.id] === "idle") setState(item.id, "hovered");
            }}
            onPointerLeave={() => {
              if (states[item.id] === "hovered") setState(item.id, "idle");
            }}
            onKeyDown={(event) => onKeyDown(item.id, event)}
          />
        ))}
        {!layout.stacked &&
          BIO_CAPABILITIES.map((item) => {
            const rest = restPositions[item.id];
            return (
              <span
                key={`${item.id}-note`}
                className="biology-annotation"
                style={{ left: rest.x + layout.size / 2, top: rest.y - 18 }}
              >
                {item.annotation}
              </span>
            );
          })}
      </div>

      <div className="biology-fallback">
        <p className="biology-fallback-lead">
          Four laboratory practices. Drag an object into the center, tap it, or use the keyboard.
        </p>
        <ul className="biology-fallback-list">
          {BIO_CAPABILITIES.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={completedId === item.id ? "is-current" : undefined}
                onClick={() =>
                  completedId === item.id ? returnHome(item.id) : snapToCenter(item.id)
                }
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        {completed ? (
          <div className="biology-reveal" role="status">
            <p>{completed.description}</p>
            <button type="button" className="text-button" onClick={() => returnHome(completed.id)}>
              Reset composition
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
