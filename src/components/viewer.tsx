"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type TouchEvent } from "react";
import { Badge } from "@/components/badge";
import { Picture } from "@/components/picture";
import { useTilt } from "@/components/tilt";
import pictures from "@/data/pictures.json";
import type { Work } from "@/data/work";

const SWIPE = 45;

/** An open card: the picture in front, all its other pictures beside it. */
export function Viewer({ work, from, onClose }: { work: Work; from?: DOMRect; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [side, setSide] = useState(1);
  const dialog = useTilt<HTMLDialogElement>();
  const front = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { pics } = work;
  const { w, h } = pictures[pics[index]];

  const go = (next: number) => {
    setSide(next >= index ? 1 : -1);
    setIndex((next + pics.length) % pics.length);
  };

  useLayoutEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    return () => element?.close();
  }, [dialog]);

  // The card flies from its place on the table, turning over on the way.
  useEffect(() => {
    const element = front.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = element.getBoundingClientRect();
    const start = from
      ? `translate(${from.x + from.width / 2 - box.x - box.width / 2}px, ${from.y + from.height / 2 - box.y - box.height / 2}px) scale(${from.width / box.width}) rotateY(-180deg)`
      : "translateY(60px) scale(0.8) rotateY(-70deg)";
    const flight = element.animate([{ transform: start }, { transform: "none" }], { duration: 850, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    return () => flight.cancel();
  }, [from]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (pics.length < 2 || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
    event.preventDefault();
    go(index + (event.key === "ArrowRight" ? 1 : -1));
  };

  const onTouchStart = (event: TouchEvent) => {
    const { clientX: x, clientY: y } = event.touches[0];
    touch.current = event.touches.length === 1 ? { x, y } : null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || pics.length < 2 || (window.visualViewport?.scale ?? 1) > 1.05) return;
    const x = event.changedTouches[0].clientX - start.x;
    const y = event.changedTouches[0].clientY - start.y;
    if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y) * 1.4) go(index + (x < 0 ? 1 : -1));
  };

  return (
    <dialog
      ref={dialog}
      className={pics.length > 1 ? "viewer" : "viewer single"}
      style={{ "--glow": work.color } as CSSProperties}
      aria-label={work.name}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <button type="button" className="round" aria-label="Close" onClick={onClose}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="stage" style={{ "--ratio": w / h } as CSSProperties} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="front" ref={front}>
          <div key={index} className="shot" style={{ "--side": side } as CSSProperties}>
            <Picture name={pics[index]} sizes="(max-width: 820px) 100vw, 66vw" alt={`${work.name}, picture ${index + 1} of ${pics.length}`} eager />
          </div>
        </div>
      </div>

      <div className="words">
        <Badge work={work} />
        <h2>{work.name}</h2>
        <p>{work.text}</p>
        {pics.length > 1 && (
          <div className="pieces">
            {pics.map((pic, i) => (
              <button key={pic} type="button" aria-label={`Picture ${i + 1}`} aria-pressed={i === index} style={{ "--i": i } as CSSProperties} onClick={() => go(i)}>
                <Picture name={pic} sizes="180px" eager />
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
