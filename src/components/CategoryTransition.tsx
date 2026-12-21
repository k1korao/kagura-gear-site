"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  const [leaving, setLeaving] = useState(false);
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
      setLeaving(false);
      setTransition({ category: target, started: performance.now() });
    }
    document.addEventListener("click", follow, true);
    return () => document.removeEventListener("click", follow, true);
  }, [category]);

  useLayoutEffect(() => {
    const changed = previous.current !== category;
    previous.current = category;
    if (changed && category && category !== transition?.category && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLeaving(false);
      setTransition({ category, started: performance.now() });
      return;
    }
    if (!transition) return;
    // A cancelled navigation must never leave the page covered.
    const ready = category === transition.category;
    const elapsed = performance.now() - transition.started;
    const delay = ready ? Math.max(0, 640 - elapsed) : changed ? 0 : 3800;
    const exit = window.setTimeout(() => setLeaving(true), delay);
    const clear = window.setTimeout(() => setTransition(null), delay + 470);
    return () => { clearTimeout(exit); clearTimeout(clear); };
  }, [category, transition]);

  if (!transition) return null;
  return <div key={transition.started} className={styles.veil} data-leaving={leaving} aria-hidden="true">
    <div className={styles.imprint}>
      <KaguraWordmark className={styles.mark} />
      <span>{copy[transition.category]}</span>
    </div>
  </div>;
}
