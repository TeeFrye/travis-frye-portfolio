"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { GolfPutt } from "@/components/golf-putt";

// The game's code only downloads once someone opens it.
const PuttingGame = dynamic(() => import("@/components/putting-game").then((m) => m.PuttingGame), {
  ssr: false,
});

const OPEN_EVENT = "open-putting-game";

// Lets other entry points (like the nav) open the game without sharing state.
export function openPuttingGame() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

// Mounted once in the nav so the game can open from any page.
export function PuttingGameHost() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  return open ? <PuttingGame onClose={() => setOpen(false)} /> : null;
}

// Easter egg: the hero putt animation doubles as the button that opens a three-hole putting game.
export function PuttingGreen() {
  return (
    <>
      <button
        type="button"
        onClick={openPuttingGame}
        aria-label="Play a three-hole putting game"
        title="Fancy a round?"
        className="mt-14 block w-full cursor-pointer overflow-x-clip rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <GolfPutt />
      </button>
      <p className="putting-hint mt-2 text-right font-mono text-xs text-muted">
        Fancy a round? Tap the green ⛳
      </p>
    </>
  );
}

export function FlagIcon() {
  return (
    <svg width="18" height="22" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 22V2M1 22h12" />
      <path d="M5 3l12 4.5L5 12z" fill="currentColor" />
    </svg>
  );
}

export function PlayGolfButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openPuttingGame}
      aria-label="Play a three-hole putting game"
      title="Fancy a round?"
      className={className}
    >
      <FlagIcon />
    </button>
  );
}
