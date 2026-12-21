"use client";

import { preload } from "react-dom";
import { usePathname, useSearchParams } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { homeCopy } from "@/lib/home-copy";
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

const TransitionContext = createContext(false);
export function usePageTransition() {
  return useContext(TransitionContext);
}

export function CategoryTransition({ children }: { children: ReactNode }) {
  preload("/images/jade-sprint.webp", { as: "image", fetchPriority: "auto" });
  const locale = useLocale();
  const copy = navigationCopy[locale];
  const pathname = usePathname();
  const params = useSearchParams();
  const category = categoryOf(pathname);
  const directStory = pathname === "/explore/glass/artist" && params.get("details") === "1";
  // This layout survives client navigation. Returning to / must not replay the intro.
  const [entering, setEntering] = useState(!directStory);
  const finishEntry = useCallback(() => setEntering(false), []);
  const [transition, setTransition] = useState<Transition | null>(null);
  const finish = useCallback(() => setTransition(null), []);
  const previous = useRef(category);

  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === "back_forward" || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntering(false);
    }
    const onRestore = (event: PageTransitionEvent) => {
      if (event.persisted) setEntering(false);
    };
    window.addEventListener("pageshow", onRestore);
    return () => window.removeEventListener("pageshow", onRestore);
  }, []);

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
    setEntering(false);
    if (!category || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTransition(null);
    } else if (category !== transition?.category) {
      setTransition({ category, started: performance.now() });
    }
  }, [category, transition]);

  return (
    <TransitionContext.Provider value={entering || !!transition}>
      {entering && !transition && <TransitionVeil label={homeCopy[locale].title} ready onFinish={finishEntry} entry />}
      {transition && <TransitionVeil key={transition.started} label={copy[transition.category]}
        ready={category === transition.category} onFinish={finish} />}
      {children}
    </TransitionContext.Provider>
  );
}

const RUN_MS = 780;
const LIFT_MS = 470;
const WAIT_LIMIT_MS = 3800;

type VeilProps = { entry?: boolean; label: string; ready: boolean; onFinish: () => void };

// Mount inside the native artwork dialog as well, so its top layer never hides the transition.
export function TransitionVeil({ label, ready, onFinish, entry }: VeilProps) {
  const start = useRef<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  useLayoutEffect(() => {
    // The server-rendered intro is timed by CSS from first paint, even before hydration.
    if (entry) {
      const cleanup = window.setTimeout(onFinish, RUN_MS + LIFT_MS);
      return () => clearTimeout(cleanup);
    }
    start.current ??= performance.now();
    // Readiness can change mid-run. Keep the original clock and bound stalled loads.
    const elapsed = performance.now() - start.current;
    const delay = Math.max(0, (ready ? RUN_MS : WAIT_LIMIT_MS) - elapsed);
    const exit = window.setTimeout(() => setLeaving(true), delay);
    const clear = window.setTimeout(onFinish, delay + LIFT_MS);
    return () => { clearTimeout(exit); clearTimeout(clear); };
  }, [entry, ready, onFinish]);

  return <div className={styles.veil} data-entry={entry} data-leaving={leaving} aria-hidden="true"
    style={{ "--run-time": `${RUN_MS}ms`, "--lift-time": `${LIFT_MS}ms` } as CSSProperties}>
    <div className={styles.imprint}>
      <KaguraWordmark className={styles.mark} />
      <span>{label}</span>
      <div className={styles.track}>
        <div className={styles.distance}>
          <div className={styles.runner} />
        </div>
      </div>
    </div>
  </div>;
}
