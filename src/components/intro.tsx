"use client";

import { useEffect, useRef, type CSSProperties, type TouchEvent } from "react";
import { Picture, type PictureName } from "@/components/picture";
import { useTilt } from "@/components/tilt";

/** The wall that turns behind the name: three rings of twelve pictures. */
const WALL: PictureName[][] = [
  ["night1", "nona2", "net1", "emoji_stick", "sys_cards", "arcane6", "zill_play", "ng_library", "sws3", "nick_list", "music1", "arcane2"],
  ["arcane1", "sys_home", "ng_uno", "barq_ready", "nona1", "ban_time", "arcane4", "trade_dash", "nmv2", "nona3", "news1", "ng_tarneeb"],
  ["nona4", "ai_chat1", "sws1", "arcane3", "sys_dash", "emoji_picker", "night2", "ng_trix", "arcane7", "net2", "nmv4", "ban_app"],
];

/** Phones are tall: the first and last ring come once more, above and below. */
const RINGS = [
  { at: -2, pics: WALL[2] },
  { at: -1, pics: WALL[0] },
  { at: 0, pics: WALL[1] },
  { at: 1, pics: WALL[2] },
  { at: 2, pics: WALL[0] },
];

/** Dark copies of the logo behind the bright one give it its thickness. */
const DEPTH = Array.from({ length: 13 }, (_, i) => i - 7);

const KEYS = ["ArrowDown", "PageDown", " "];

/** The first screen: who I am. The button at the bottom opens the projects. */
export function Intro({ leaving, onEnter }: { leaving: boolean; onEnter: () => void }) {
  const screen = useTilt<HTMLElement>();
  const mark = useRef<HTMLDivElement>(null);
  const touch = useRef(0);

  useEffect(() => {
    if (leaving) return;
    const down = (event: KeyboardEvent) => {
      if (!KEYS.includes(event.key) || (event.target as HTMLElement).closest("a, button, [popover]")) return;
      event.preventDefault();
      onEnter();
    };
    const wheel = (event: WheelEvent) => {
      if (event.deltaY > 12) onEnter();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("wheel", wheel);
    };
  }, [leaving, onEnter]);

  // On the way in, the big logo flies to its place in the header.
  useEffect(() => {
    const logo = mark.current;
    const home = document.querySelector(".logo img");
    if (!leaving || !logo || !home || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = logo.getBoundingClientRect();
    const b = home.getBoundingClientRect();
    const move = `translate(${b.x + b.width / 2 - a.x - a.width / 2}px, ${b.y + b.height / 2 - a.y - a.height / 2}px) scale(${b.width / a.width})`;
    const flight = logo.animate([{ transform: "none" }, { transform: move }], { duration: 850, easing: "cubic-bezier(0.5, 0, 0.1, 1)", fill: "forwards" });
    return () => flight.cancel();
  }, [leaving]);

  const onTouchEnd = (event: TouchEvent) => {
    if (touch.current - event.changedTouches[0].clientY > 50) onEnter();
  };

  return (
    <section
      ref={screen}
      className={leaving ? "intro leaving" : "intro"}
      aria-label="Saad Hwareen"
      inert={leaving}
      onTouchStart={(event) => {
        touch.current = event.touches[0].clientY;
      }}
      onTouchEnd={onTouchEnd}
    >
      <div className="wall" aria-hidden="true">
        <div className="drum">
          {RINGS.map(({ at, pics }) => (
            <div key={at} className={Math.abs(at) > 1 ? "ring extra" : "ring"} style={{ "--row": at } as CSSProperties}>
              {pics.map((pic, i) => (
                <span key={pic} className={i > 4 ? "tile far" : "tile"} style={{ "--i": i - 2 } as CSSProperties}>
                  <Picture name={pic} sizes="480px" eager />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="hello">
        <div className="mark" ref={mark}>
          <div className="lean">
            <div className="spin">
              {DEPTH.map((z) => (
                <Picture key={z} name="saad_edge" sizes="430px" style={{ "--z": z } as CSSProperties} eager />
              ))}
              <Picture name="saad" sizes="430px" style={{ "--z": 6 } as CSSProperties} eager />
              <i className="glint" />
            </div>
          </div>
        </div>
        <h1>Saad Hwareen</h1>
        <p>I make games, Discord bots, websites and Windows apps.</p>
      </div>

      <button type="button" className="btn solid enter" onClick={onEnter}>
        See my work
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </section>
  );
}
