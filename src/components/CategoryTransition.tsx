"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { navigationCopy } from "@/lib/navigation-copy";
import { KaguraWordmark } from "./KaguraWordmark";
import { useLocale } from "./LocaleProvider";
import styles from "./CategoryTransition.module.css";

function categoryOf(path: string) {
  const [, section, category] = path.split("/");
  if (section !== "explore") return null;
  if (category === "glass") return "glass";
  if (category === "keycaps" || category === "metal") return "keycaps";
  return null;
}

type Transition = { category: "glass" | "keycaps"; started: number };

export function CategoryTransition() {
  const copy = navigationCopy[useLocale()];
  const category = categoryOf(usePathname());
  const [transition, setTransition] = useState<Transition | null>(null);
  const finish = useCallback(() => setTransition(null), []);
  const previous = useRef(category);

  // Cover slow route loads immediately, without delaying Next's navigation or prefetch.
  useEffect(() => {
    function follow(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const anchor = event.target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement) || anchor.origin !== location.origin ||
          anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      const target = categoryOf(anchor.pathname);
      if (!target || target === category || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setTransition({ category: target, started: performance.now() });
    }
    document.addEventListener("click", follow, true);
    return () => document.removeEventListener("click", follow, true);
  }, [category]);

  useLayoutEffect(() => {
    const changed = previous.current !== category;
    previous.current = category;
    if (!changed) return;
    if (!category || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTransition(null);
    } else if (category !== transition?.category) {
      setTransition({ category, started: performance.now() });
    }
  }, [category, transition]);

  if (!transition) return null;
  return <TransitionVeil key={transition.started} label={copy[transition.category]}
    ready={category === transition.category} onFinish={finish} />;
}

const RUN_MS = 780;
const LIFT_MS = 470;
const WAIT_LIMIT_MS = 3800;

type VeilProps = { label: string; ready: boolean; onFinish: () => void };

// Mount inside the native artwork dialog as well, so its top layer never hides the transition.
export function TransitionVeil({ label, ready, onFinish }: VeilProps) {
  const start = useRef<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  useLayoutEffect(() => {
    start.current ??= performance.now();
    // Readiness can change mid-run. Keep the original clock and bound stalled loads.
    const elapsed = performance.now() - start.current;
    const delay = Math.max(0, (ready ? RUN_MS : WAIT_LIMIT_MS) - elapsed);
    const exit = window.setTimeout(() => setLeaving(true), delay);
    const clear = window.setTimeout(onFinish, delay + LIFT_MS);
    return () => { clearTimeout(exit); clearTimeout(clear); };
  }, [ready, onFinish]);

  return <div className={styles.veil} data-leaving={leaving} aria-hidden="true"
    style={{ "--run-time": `${RUN_MS}ms`, "--lift-time": `${LIFT_MS}ms` } as CSSProperties}>
    <div className={styles.imprint}>
      <KaguraWordmark className={styles.mark} />
      <span>{label}</span>
      <div className={styles.track}>
        <div className={styles.distance}>
          <PixelRunner />
        </div>
      </div>
    </div>
  </div>;
}

function PixelRunner() {
  return (
    <svg className={styles.runner} viewBox="0 0 24 18" fill="currentColor" shapeRendering="crispEdges" focusable="false">
      <g className={styles.stride}>
        <path d="M9 12h6v2h-3v2H9v1H5v-4h2v1h2zM15 13h3v2h3v3h-6v-2h-2v-2h2z" />
        <path fill="#7145ff" d="M5 13h2v3H5zM15 17h6v1h-6z" />
      </g>
      <g className={styles.step}>
        <path d="M10 12h7v4h-2v2H9v-2h3v-2h-2zM17 12h3v3h-3z" />
        <path fill="#7145ff" d="M9 17h6v1H9zM18 12h2v1h-2z" />
      </g>
      <g className={styles.body}>
        <path d="M11 0h8v1h2v2h1v5h-2v1h-2v2h-1v3H9v-3H7V9h3V8H9V3h1V1h1zM18 10h2V9h3v3h-2v1h-3z" />
        <path fill="#bfff20" d="M14 4h8v3h-8z" />
        <path d="M16 5h1v2h-1zM20 5h1v2h-1z" />
        <path fill="#f7f8fe" d="M11 2h2V1h3v1h-3v1h-2zM11 11h2v2h-2z" />
        <path fill="#ff2369" d="M9 8h3v1h7v1h-7v1H9zM4 7h3v1h2v2H6V9H3V8H0V6h4z" />
        <path fill="#ff2369" className={styles.tail} d="M2 11h4v-1h3v1H7v1H2z" />
      </g>
    </svg>
  );
}
