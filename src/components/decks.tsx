"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { Badge } from "@/components/badge";
import { Intro } from "@/components/intro";
import { Picture } from "@/components/picture";
import { useTilt } from "@/components/tilt";
import { Viewer } from "@/components/viewer";
import { decks, works, type Work } from "@/data/work";

/** The decks turn by themselves until the visitor touches one. */
const TURN = 6500;
/** How long the first screen takes to leave. */
const LEAVE = 900;
/** The address of the projects page. No address: the first screen. */
const WORK = "#work";

const fromAddress = () => works.find((work) => `#${work.id}` === window.location.hash) ?? null;

type CardProps = { work: Work; place: CSSProperties; alone: boolean; onOpen: (work: Work, from: DOMRect) => void };

/** A card alone on the table is wide, with more of its pictures on both sides. */
function Card({ work, place, alone, onOpen }: CardProps) {
  return (
    <button type="button" className="card" style={place} onClick={(event) => onOpen(work, event.currentTarget.getBoundingClientRect())}>
      {alone &&
        work.pics.slice(1, 5).map((pic, i) => (
          <span key={pic} className="wing" style={{ "--s": [-1, 1, -2, 2][i] } as CSSProperties}>
            <Picture name={pic} sizes="(max-width: 820px) 45vw, 460px" eager />
          </span>
        ))}
      <span className="face">
        <span className="art" style={{ background: work.back }}>
          {work.cover && (
            <Picture name={work.cover.pic} sizes="(max-width: 820px) 60vw, 640px" className="cover" style={{ objectPosition: work.cover.at }} eager />
          )}
          {work.floats?.map((float) => (
            <Picture key={float.pic} name={float.pic} sizes="320px" className="float" style={float.style} eager />
          ))}
        </span>
        <span className="about">
          <Badge work={work} />
          <strong>{work.name}</strong>
          <span>{work.short}</span>
        </span>
      </span>
    </button>
  );
}

export function Decks() {
  const [stage, setStage] = useState<"intro" | "leaving" | "work">("intro");
  const [active, setActive] = useState(0);
  const [turning, setTurning] = useState(true);
  const [open, setOpen] = useState<{ work: Work; from?: DOMRect } | null>(null);
  const table = useTilt<HTMLElement>();
  const inside = stage !== "intro";

  // An open project has its own address (#arcane), so it can be shared and the Back button closes it.
  useEffect(() => {
    const read = () => {
      const work = fromAddress();
      setOpen((now) => (work ? (now?.work === work ? now : { work }) : null));
      setStage((now) => (!work && window.location.hash !== WORK ? "intro" : now === "leaving" ? now : "work"));
      if (window.location.href.endsWith("#")) window.history.replaceState(null, "", window.location.pathname);
      if (!work) return;
      setTurning(false);
      setActive(decks.findIndex((deck) => deck.works.includes(work)));
    };
    read();
    window.addEventListener("popstate", read);
    window.addEventListener("hashchange", read);
    return () => {
      window.removeEventListener("popstate", read);
      window.removeEventListener("hashchange", read);
    };
  }, []);

  useEffect(() => {
    if (!inside || !turning || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActive((now) => (now + 1) % decks.length);
    }, TURN);
    return () => clearInterval(timer);
  }, [inside, turning]);

  useEffect(() => {
    if (stage !== "leaving") return;
    table.current?.focus({ preventScroll: true });
    const timer = setTimeout(() => setStage("work"), LEAVE);
    return () => clearTimeout(timer);
  }, [stage, table]);

  const enter = useCallback(() => {
    window.history.pushState(null, "", WORK);
    setStage("leaving");
  }, []);

  const stop = useCallback(() => setTurning(false), []);

  const show = useCallback((work: Work, from: DOMRect) => {
    window.history.pushState({ fromDecks: true }, "", `#${work.id}`);
    setTurning(false);
    setOpen({ work, from });
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.fromDecks) {
      window.history.back();
    } else {
      window.history.replaceState(null, "", WORK);
      setOpen(null);
    }
  }, []);

  return (
    <>
      {stage !== "work" && <Intro leaving={stage === "leaving"} onEnter={enter} />}

      <main className="table" ref={table} tabIndex={-1} hidden={!inside} style={{ "--glow": decks[active].color } as CSSProperties}>
        <h2 className="title">Things I’ve made</h2>

        <div className="room" onPointerMove={stop} onTouchStart={stop} onFocus={stop}>
          {decks.map((deck, i) => (
            <section key={deck.id} id={deck.id} className={deck.works.length === 1 ? "fan solo" : "fan"} aria-label={deck.name} hidden={i !== active} style={{ "--n": deck.works.length } as CSSProperties}>
              {deck.works.map((work, k) => (
                <Card key={work.id} work={work} alone={deck.works.length === 1} place={{ "--i": k, "--k": k - (deck.works.length - 1) / 2 } as CSSProperties} onOpen={show} />
              ))}
            </section>
          ))}
        </div>

        <div className="tabs" role="group" aria-label="Kinds of projects">
          {decks.map((deck, i) => (
            <button
              key={deck.id}
              type="button"
              aria-pressed={i === active}
              aria-controls={deck.id}
              onClick={() => {
                stop();
                setActive(i);
                window.scrollTo({ top: 0 });
              }}
            >
              <span className="pile" aria-hidden="true">
                {deck.works.slice(0, 3).map((work) => (
                  <Picture key={work.id} name={work.pics[0]} sizes="48px" eager />
                ))}
              </span>
              <span>
                <b>{deck.name}</b>
                <small>{deck.note ?? `${deck.works.length} projects`}</small>
              </span>
            </button>
          ))}
        </div>

        {open && <Viewer key={open.work.id} work={open.work} from={open.from} onClose={close} />}
      </main>
    </>
  );
}
