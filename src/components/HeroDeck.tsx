"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftRight } from "lucide-react";
import { featuredArtist } from "@/lib/artist-editions";
import styles from "./HeroDeck.module.css";
import { KaguraWordmark } from "./KaguraWordmark";
import { CouponKeyboard } from "./CouponKeyboard";
import { useLocale } from "./LocaleProvider";
import { MonochromePadSurface } from "./MonochromePadSurface";

const finishes = ["artist", "white", "black"] as const;
const COPY = {
  en: { finish: "Glass", white: "White", black: "Black", change: "Switch to" },
  zh: { finish: "玻璃垫", white: "白色", black: "黑色", change: "切换至" },
  ja: { finish: "ガラスパッド", white: "ホワイト", black: "ブラック", change: "次のデザイン：" },
} as const;

export function HeroDeck({ padLabel, keysLabel }: { padLabel: string; keysLabel: string }) {
  const locale = useLocale();
  const copy = COPY[locale];
  const deck = useRef<HTMLDivElement>(null);
  const pad = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const tone = finishes[index];
  const next = (index + 1) % finishes.length;
  const art = featuredArtist[locale];
  const names = { artist: art.name, white: copy.white, black: copy.black };
  const switchLabel = `${copy.finish}: ${names[tone]}. ${copy.change} ${names[finishes[next]]}`;

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const host = deck.current;
    const surface = pad.current;
    if (!host || !surface || (event.target as HTMLElement).closest("button, input, #kikora-play") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
      <div ref={pad} className={styles.pad} data-tone={tone}>
        {tone === "artist" ? (
          <Link className={styles.print} href="/explore/glass/artist?art=artist-001&view=inspect"
            aria-label={`${art.action} / ${art.credit} ${featuredArtist.artist}`}>
            <Image src={featuredArtist.image} alt={art.note} width={1435} height={1230} unoptimized priority draggable={false} />
          </Link>
        ) : (
          <div role="img" aria-label={`${padLabel} / ${names[tone]}`}>
            <MonochromePadSurface tone={tone} className={styles.padSurface} />
          </div>
        )}
        <div className={styles.glare} aria-hidden="true" />
      </div>
    </div>
    <button type="button" className={styles.finishSwitch} onClick={() => setIndex(next)} aria-label={switchLabel} title={switchLabel}>
      <i data-tone={tone} aria-hidden="true" /><span aria-live="polite">{copy.finish} / {names[tone]}</span><ArrowLeftRight aria-hidden="true" size={15} />
    </button>
    <div className={styles.token} aria-hidden="true"><div><KaguraWordmark /></div></div>

    <CouponKeyboard label={keysLabel} onFocus={resetPointer} />
  </div>;
}
