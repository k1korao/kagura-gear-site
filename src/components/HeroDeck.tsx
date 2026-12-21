"use client";

import { useRef, useState } from "react";
import styles from "./HeroDeck.module.css";
import { KaguraWordmark } from "./KaguraWordmark";
import { CouponKeyboard } from "./CouponKeyboard";
import { useLocale } from "./LocaleProvider";
import { MonochromePadSurface } from "./MonochromePadSurface";

const COPY = {
  en: {
    finish: "GLASS FINISH",
  },
  zh: {
    finish: "玻璃配色",
  },
  ja: {
    finish: "ガラスのカラー",
  },
} as const;

/** A local brand interaction alongside the glass finish preview. */
export function HeroDeck({ padLabel, keysLabel }: { padLabel: string; keysLabel: string }) {
  const locale = useLocale();
  const copy = COPY[locale];
  const deck = useRef<HTMLDivElement>(null);
  const pad = useRef<HTMLDivElement>(null);
  const [tone, setTone] = useState<"white" | "black">("white");
  const isBlack = tone === "black";
  const finish = locale === "zh" ? (isBlack ? "黑色" : "白色") : locale === "ja" ? (isBlack ? "ブラック" : "ホワイト") : (isBlack ? "Black" : "White");
  const switchLabel = locale === "zh" ? `切换到${isBlack ? "白色" : "黑色"}玻璃垫` : locale === "ja"
    ? `${isBlack ? "ホワイト" : "ブラック"}のガラスパッドに切り替え`
    : `Switch to ${isBlack ? "white" : "black"} glass`;

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const host = deck.current;
    const surface = pad.current;
    if (!host || !surface || (event.target as HTMLElement).closest("button, a, input, #kikora-play") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = host.getBoundingClientRect();
    host.style.setProperty("--px", ((event.clientX - bounds.left) / bounds.width - .5).toFixed(3));
    host.style.setProperty("--py", ((event.clientY - bounds.top) / bounds.height - .5).toFixed(3));
    const padBounds = surface.getBoundingClientRect();
    surface.style.setProperty("--lx", `${Math.max(0, Math.min(100, (event.clientX - padBounds.left) / padBounds.width * 100))}%`);
    surface.style.setProperty("--ly", `${Math.max(0, Math.min(100, (event.clientY - padBounds.top) / padBounds.height * 100))}%`);
  }

  function resetPointer() {
    deck.current?.style.setProperty("--px", "0");
    deck.current?.style.setProperty("--py", "0");
  }

  return <div ref={deck} className={styles.deck} onPointerMove={onPointerMove} onPointerLeave={resetPointer}>
    <div className={styles.padWrap}>
      <div ref={pad} className={styles.pad} data-tone={tone} aria-label={`${padLabel} — ${finish}`} role="img">
        <MonochromePadSurface tone={tone} className={styles.padSurface} />
        <div className={styles.glare} aria-hidden="true" />
      </div>
    </div>
    <button type="button" className={styles.finishSwitch} onClick={() => setTone(value => value === "white" ? "black" : "white")} aria-label={switchLabel}>
      <i data-tone={tone} aria-hidden="true" /><span>{copy.finish} / {finish}</span><b aria-hidden="true">↔</b>
    </button>
    <div className={styles.token} aria-hidden="true"><div><KaguraWordmark /></div></div>

    <CouponKeyboard label={keysLabel} onFocus={resetPointer} />
  </div>;
}
