"use client";

import { useEffect, useRef } from "react";

/** Follows the mouse: --mx and --my go from -1 to 1 on the element, softly. Nothing runs while the mouse rests. */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let frame = 0;

    const draw = () => {
      now.x += (goal.x - now.x) * 0.08;
      now.y += (goal.y - now.y) * 0.08;
      ref.current?.style.setProperty("--mx", now.x.toFixed(4));
      ref.current?.style.setProperty("--my", now.y.toFixed(4));
      frame = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 0.002 ? requestAnimationFrame(draw) : 0;
    };
    const move = (event: PointerEvent) => {
      goal.x = (event.clientX / window.innerWidth) * 2 - 1;
      goal.y = (event.clientY / window.innerHeight) * 2 - 1;
      frame ||= requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}
