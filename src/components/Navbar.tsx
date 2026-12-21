"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, ChevronDown, CircleHelp, House, Mail, Menu, Minus, Moon, Plus, Sun, X } from "lucide-react";
import { featuredArtist } from "@/lib/artist-editions";
import { themeCookie, type Theme } from "@/lib/theme";
import { ReleaseSignup } from "./ReleaseSignup";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { navigationCopy } from "@/lib/navigation-copy";
import { siteConfig } from "@/lib/site";
import { DiscordIcon } from "./DiscordIcon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CollectionSound } from "./CollectionSound";
import { KaguraIdentity } from "./KaguraIdentity";
import styles from "./Navbar.module.css";

type Category = "glass" | "keycaps";

export function Navbar({ initialTheme }: { initialTheme: Theme }) {
  const pathname = usePathname();
  const locale = useLocale();
  const copy = navigationCopy[locale];
  const [theme, setTheme] = useState(initialTheme);
  const themeLabel = theme === "dark" ? copy.lightMode : copy.darkMode;
  const ThemeIcon = theme === "dark" ? Sun : Moon;
  const [collapsed, setCollapsed] = useState<Record<Category, boolean>>({ glass: false, keycaps: false });

  const premium = pathname === "/" || pathname.startsWith("/shrine") || pathname.startsWith("/explore");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<Category | null>(null);
  const clickOpenedCategory = useRef<Category | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const categoryTriggers = useRef<Partial<Record<Category, HTMLButtonElement | null>>>({});
  const categories = [
    { id: "glass", label: copy.glass, collectionsLabel: copy.glassCollections, directions: copy.glassDirections, collections: copy.collections, hide: copy.hideGlass, show: copy.showGlass },
    { id: "keycaps", label: copy.keycaps, collectionsLabel: copy.keycapsCollections, directions: copy.keycapsDirections, collections: copy.keycapCollections, hide: copy.hideKeycaps, show: copy.showKeycaps },
  ] as const;

  useEffect(() => {
    if (!menuOpen && !openCategory) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setMenuOpen(false);
        clickOpenedCategory.current = null;
        setOpenCategory(null);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [menuOpen, openCategory]);

  useEffect(() => {
    if (!menuOpen) return;
    function dismiss() { setMenuOpen(false); }
    window.addEventListener("popstate", dismiss);
    return () => window.removeEventListener("popstate", dismiss);
  }, [menuOpen]);

  function closeCategory() { clickOpenedCategory.current = null; setOpenCategory(null); }
  function closeMenus() { setMenuOpen(false); closeCategory(); }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.cookie = `${themeCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    setTheme(next);
  }

  const themeButton = (
    <button type="button" className={styles.themeToggle} onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
      <ThemeIcon size={21} strokeWidth={1.65} aria-hidden="true" key={theme} />
    </button>
  );

  return (
    <header ref={headerRef} className={styles.header} data-open={menuOpen}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) closeMenus();
      }}
      data-explore={pathname.startsWith("/explore/") && pathname !== "/explore/glass/artist"} onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (menuOpen) { event.preventDefault(); closeMenus(); menuTrigger.current?.focus(); }
      else if (openCategory) { event.preventDefault(); closeCategory(); categoryTriggers.current[openCategory]?.focus(); }
    }}>
      {menuOpen && <div className={styles.scrim} aria-hidden="true" onClick={() => { closeMenus(); menuTrigger.current?.focus({ preventScroll: true }); }} />}
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label={copy.home} onClick={closeMenus}><KaguraIdentity compact /></Link>
        <nav className={styles.desktopNav} aria-label={copy.primary}>
          {categories.map(category => {
            const expanded = openCategory === category.id && !menuOpen;
            return <div key={category.id} className={styles.glassNav}
              onPointerEnter={(event) => {
                if (menuOpen || event.pointerType !== "mouse") return;
                if (clickOpenedCategory.current !== category.id) clickOpenedCategory.current = null;
                setOpenCategory(category.id);
              }}
              onPointerLeave={(event) => {
                if (menuOpen || event.pointerType !== "mouse" || clickOpenedCategory.current === category.id || event.currentTarget.contains(document.activeElement)) return;
                setOpenCategory(value => value === category.id ? null : value);
              }}
              onBlur={(event) => {
                if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
                if (clickOpenedCategory.current === category.id) clickOpenedCategory.current = null;
                setOpenCategory(value => value === category.id ? null : value);
              }}>
              <div className={styles.glassLink}>
                <Link href={`/explore/${category.id}`} aria-current={pathname === `/explore/${category.id}` ? "page" : undefined} onClick={closeMenus}>{category.label}</Link>
                <button ref={element => { categoryTriggers.current[category.id] = element; }} type="button" className={styles.submenuToggle} aria-label={category.collectionsLabel} aria-expanded={expanded} aria-controls={`${category.id}-navigation`} onClick={() => {
                  setMenuOpen(false);
                  if (clickOpenedCategory.current === category.id) closeCategory();
                  else { clickOpenedCategory.current = category.id; setOpenCategory(category.id); }
                }}><ChevronDown size={14} aria-hidden="true" /></button>
              </div>
              {expanded ? <div id={`${category.id}-navigation`} className={styles.glassDropdown}><span className={styles.dropdownLabel}>{category.directions}</span>{category.collections.map(collection => <Link key={collection.id} href={`/explore/${category.id}/${collection.id}`} aria-current={pathname === `/explore/${category.id}/${collection.id}` ? "page" : undefined} onClick={closeMenus}><span>{collection.label}<small>{collection.note}</small></span><span aria-hidden="true">↗</span></Link>)}</div> : null}
            </div>;
          })}
        </nav>
        <div className={styles.tools}>
          {premium ? <CollectionSound /> : null}
          <LanguageSwitcher />
          {themeButton}
          <button ref={menuTrigger} type="button" className={`${styles.menuToggle} ${menuOpen ? styles.menuActive : ""}`} aria-expanded={menuOpen} aria-controls="site-navigation-menu" aria-label={menuOpen ? copy.closeMenu : copy.openMenu} onClick={() => { setMenuOpen(value => !value); closeCategory(); }}><span>{menuOpen ? copy.close : copy.menu}</span>{menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && (
        <nav id="site-navigation-menu" className={styles.menuPanel} aria-label={copy.expanded}>
          <div className={styles.menuBody}>
            <Link className={styles.spotlight} href="/explore/glass/artist?art=artist-001" onClick={closeMenus}>
              <Image src={featuredArtist.original} alt="" fill sizes="406px" />
              <strong>{featuredArtist[locale].name}</strong>
              <span>{featuredArtist[locale].credit} <b lang="zh-CN">{featuredArtist.artist}</b></span>
              <ArrowUpRight aria-hidden="true" size={22} />
            </Link>
            <div className={styles.menuProducts}>
              {categories.map((category, index) => {
                const expanded = !collapsed[category.id];
                const path = `/explore/${category.id}`;
                const Toggle = expanded ? Minus : Plus;
                return (
                  <div key={category.id} className={styles.group}>
                    <div className={styles.categoryRow}>
                      <Link href={path} aria-current={pathname === path ? "page" : undefined} onClick={closeMenus}>
                        <span aria-hidden="true">0{index + 1}</span>{category.label}
                      </Link>
                      <button type="button" aria-label={expanded ? category.hide : category.show} aria-expanded={expanded}
                        aria-controls={`menu-${category.id}-collections`}
                        onClick={() => setCollapsed(prev => ({ ...prev, [category.id]: !prev[category.id] }))}>
                        <Toggle size={17} aria-hidden="true" />
                      </button>
                    </div>
                    <div id={`menu-${category.id}-collections`} className={styles.menuSubnav} hidden={!expanded}>
                      {category.collections.map(collection => {
                        const href = `${path}/${collection.id}`;
                        return <Link key={collection.id} href={href} aria-current={pathname === href ? "page" : undefined}
                          onClick={closeMenus}>{collection.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>;
                      })}
                    </div>
                  </div>
                );
              })}
              <ReleaseSignup label={copy.updatesAction} className={styles.subscribe}
                onOpen={() => { closeMenus(); menuTrigger.current?.focus({ preventScroll: true }); }} />
            </div>
          </div>
          <div className={styles.dock}>
            <Link href="/" aria-label={copy.home} title={copy.home} onClick={closeMenus}><House aria-hidden="true" /></Link>
            {themeButton}
            <Link href="/about" aria-label={copy.about} title={copy.about} onClick={closeMenus}><BookOpen aria-hidden="true" /></Link>
            <Link href="/faq" aria-label={copy.faq} title={copy.faq} onClick={closeMenus}><CircleHelp aria-hidden="true" /></Link>
            <a href={siteConfig.discordInviteUrl} target="_blank" rel="noopener noreferrer" title={copy.discord}
              aria-label={copy.discordLabel} onClick={closeMenus}><DiscordIcon /></a>
            <Link href="/contact" aria-label={copy.contact} title={copy.contact} onClick={closeMenus}><Mail aria-hidden="true" /></Link>
          </div>
        </nav>
      )}
    </header>
  );
}
