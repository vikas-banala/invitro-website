"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import type { BioCapability, ObjectMotionState } from "@/lib/biology";
import { BioIllustration } from "@/components/svg/bio-illustration";

type Props = {
  capability: BioCapability;
  state: ObjectMotionState;
  x: number;
  y: number;
  size: number;
  reducedMotion: boolean;
  hidden: boolean;
  onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLButtonElement>) => void;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
};

export function DraggableBioObject({
  capability,
  state,
  x,
  y,
  size,
  reducedMotion,
  hidden,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerEnter,
  onPointerLeave,
  onKeyDown,
}: Props) {
  const instant = state === "dragging" || reducedMotion;

  return (
    <button
      type="button"
      className="bio-object"
      data-state={state}
      data-id={capability.id}
      aria-label={capability.keyboardHint}
      aria-describedby={`bio-desc-${capability.id}`}
      aria-pressed={state === "completed"}
      tabIndex={0}
      style={{
        width: size,
        height: size,
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : "auto",
        transform: `translate3d(${x}px, ${y}px, 0)`,
        transition: instant
          ? "none"
          : "transform var(--motion-snap) var(--ease-out), opacity var(--motion-medium) var(--ease-out)",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onKeyDown={onKeyDown}
    >
      <span className="bio-object-orbit" aria-hidden="true" />
      <span className="bio-object-face" aria-hidden="true">
        <BioIllustration id={capability.id} active={state === "completed" || state === "dragging" || state === "hovered"} />
      </span>
      <span className="bio-object-label">{capability.shortLabel}</span>
      <span className="sr-only" id={`bio-desc-${capability.id}`}>
        {capability.description} Press Enter or Space to send this object to the laboratory target.
        Arrow keys move between objects. Escape returns it home.
      </span>
    </button>
  );
}
