"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { navigationCopy } from "@/lib/navigation-copy";
import { siteConfig } from "@/lib/site";
import { DiscordIcon } from "./DiscordIcon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CollectionSound } from "./CollectionSound";
import { KaguraIdentity } from "./KaguraIdentity";
import styles from "./Navbar.module.css";

export function Navbar() {
  const pathname = usePathname();
  const copy = navigationCopy[useLocale()];
  const premium = pathname === "/" || pathname.startsWith("/shrine") || pathname.startsWith("/explore");
  const [menuOpen, setMenuOpen] = useState(false);
  const [keycapsOpen, setKeycapsOpen] = useState(false);
  const pinned = useRef(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const keycapsTrigger = useRef<HTMLButtonElement>(null);
  const closeCategory = useCallback(() => { pinned.current = false; setKeycapsOpen(false); }, []);
  const closeMenus = useCallback(() => { setMenuOpen(false); closeCategory(); }, [closeCategory]);
  const glassLink = <Link href="/explore/glass/artist" aria-current={pathname === "/explore/glass/artist" ? "page" : undefined} onClick={closeMenus}>{copy.glass}</Link>;

  useEffect(() => {
    if (!menuOpen && !keycapsOpen) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        closeMenus();
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [menuOpen, keycapsOpen, closeMenus]);

  function keycapLinks(showNotes: boolean) {
    return copy.keycapCollections.map(collection => {
      const path = `/explore/keycaps/${collection.id}`;
      return <Link key={collection.id} href={path} aria-current={pathname === path ? "page" : undefined} onClick={closeMenus}>
        <span>{collection.label}{showNotes && <small>{collection.note}</small>}</span><span aria-hidden="true">↗</span>
      </Link>;
    });
  }

  return (
    <header ref={headerRef} className={styles.header} onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (menuOpen) { event.preventDefault(); closeMenus(); menuTrigger.current?.focus(); }
      else if (keycapsOpen) { event.preventDefault(); closeCategory(); keycapsTrigger.current?.focus(); }
    }}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label={copy.home} onClick={closeMenus}><KaguraIdentity compact /></Link>
        <nav className={styles.desktopNav} aria-label={copy.primary}>
          {glassLink}
          <div className={styles.glassNav}
            onPointerEnter={event => { if (!menuOpen && event.pointerType === "mouse") setKeycapsOpen(true); }}
            onPointerLeave={event => {
              if (!menuOpen && event.pointerType === "mouse" && !pinned.current && !event.currentTarget.contains(document.activeElement)) closeCategory();
            }}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeCategory(); }}>
            <div className={styles.glassLink}>
              <Link href="/explore/keycaps" aria-current={pathname === "/explore/keycaps" ? "page" : undefined} onClick={closeMenus}>{copy.keycaps}</Link>
              <button ref={keycapsTrigger} type="button" className={styles.submenuToggle} aria-label={copy.keycapsCollections}
                aria-expanded={keycapsOpen && !menuOpen} aria-controls="keycaps-navigation" onClick={() => {
                  setMenuOpen(false);
                  pinned.current = !pinned.current;
                  setKeycapsOpen(pinned.current);
                }}><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg></button>
            </div>
            {keycapsOpen && !menuOpen && <div id="keycaps-navigation" className={styles.glassDropdown}>
              <span className={styles.dropdownLabel}>{copy.keycapsDirections}</span>
              {keycapLinks(true)}
            </div>}
          </div>
        </nav>
        <div className={styles.tools}>
          {premium ? <CollectionSound /> : null}
          <LanguageSwitcher />
          <button ref={menuTrigger} type="button" className={`${styles.menuToggle} ${menuOpen ? styles.menuActive : ""}`} aria-expanded={menuOpen} aria-controls="site-navigation-menu" aria-label={menuOpen ? copy.closeMenu : copy.openMenu} onClick={() => { setMenuOpen(value => !value); closeCategory(); }}><span>{menuOpen ? copy.close : copy.menu}</span><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">{menuOpen ? <path d="m4 4 12 12M4 16 16 4" /> : <path d="M2 6h16M2 13h16" />}</svg></button>
        </div>
      </div>
      {menuOpen ? <nav id="site-navigation-menu" className={styles.menuPanel} aria-label={copy.expanded}>
        <div className={styles.menuProducts}>
          <span className={styles.menuLabel}>{copy.exploreObjects}</span>
          <div className={styles.mobileGlassRow}>{glassLink}</div>
          <div className={styles.mobileGlassRow}>
            <Link href="/explore/keycaps" onClick={closeMenus}>{copy.keycaps}</Link>
            <button type="button" aria-label={keycapsOpen ? copy.hideKeycaps : copy.showKeycaps} aria-expanded={keycapsOpen}
              aria-controls="menu-keycaps-collections" onClick={() => setKeycapsOpen(value => !value)}>{keycapsOpen ? "−" : "+"}</button>
          </div>
          {keycapsOpen && <div id="menu-keycaps-collections" className={styles.menuSubnav}>{keycapLinks(false)}</div>}
        </div>
        <div className={styles.menuMore}><span className={styles.menuLabel}>KIKORA</span><Link href="/" onClick={closeMenus}>{copy.story}</Link><Link href="/about" onClick={closeMenus}>{copy.about}</Link><Link href="/contact" onClick={closeMenus}>{copy.contact}</Link><Link href="/faq" onClick={closeMenus}>{copy.faq}</Link><Link href="/#newsletter" onClick={closeMenus}>{copy.updates} <span aria-hidden="true">↗</span></Link><a className={styles.discordLink} href={siteConfig.discordInviteUrl} target="_blank" rel="noopener noreferrer" aria-label={copy.discordLabel} onClick={closeMenus}><DiscordIcon /><span>{copy.discord}</span><span aria-hidden="true">↗</span></a></div>
      </nav> : null}
    </header>
  );
}
