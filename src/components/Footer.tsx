"use client";

import Link from "next/link";
import { ReleaseSignup } from "./ReleaseSignup";
import { useLocale } from "@/components/LocaleProvider";
import { navigationCopy } from "@/lib/navigation-copy";
import { siteConfig, supportMailto } from "@/lib/site";
import { KaguraIdentity } from "./KaguraIdentity";
import { QQGroup } from "./QQGroup";
import { DiscordIcon } from "./DiscordIcon";
import styles from "./Navbar.module.css";

export function Footer() {
  const copy = navigationCopy[useLocale()];
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        <div className={styles.footerBrand}>
          <Link href="/" aria-label={copy.home}><KaguraIdentity /></Link>
          <p>{copy.brand[0]}<br />{copy.brand[1]}</p>
          <a href={supportMailto(copy.supportSubject)}>{siteConfig.supportEmail}</a>
          <QQGroup compact />
          <a className={styles.discordButton} href={siteConfig.discordInviteUrl} target="_blank" rel="noopener noreferrer" aria-label={copy.discordLabel}><DiscordIcon /><span>{copy.discord}</span><span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.footerGroup}>
          <h2>{copy.explore}</h2>
          <Link href="/explore/glass">{copy.glass}</Link>
          {copy.collections.map(collection => <Link key={collection.id} className={styles.footerSubLink} href={`/explore/glass/${collection.id}`}>{collection.label}</Link>)}
          <Link href="/explore/keycaps">{copy.keycaps}</Link>
          {copy.keycapCollections.map(collection => <Link key={collection.id} className={styles.footerSubLink} href={`/explore/keycaps/${collection.id}`}>{collection.label}</Link>)}
        </div>
        <div className={styles.footerGroup}>
          <h2>{copy.information}</h2>
          <Link href="/about">{copy.about}</Link>
          <Link href="/faq">{copy.faq}</Link>
          <Link href="/contact">{copy.contact}</Link>
          <Link href="/shipping-policy">{copy.shipping}</Link>
          <Link href="/return-policy">{copy.returns}</Link>
        </div>
        <div className={styles.footerNote}>
          <span>{copy.status}</span>
          <h2>{copy.invitation[0]}<br />{copy.invitation[1]}</h2>
          <p>{copy.invitationBody}</p>
          <ReleaseSignup label={copy.updatesAction} />
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>© {new Date().getFullYear()} KIKORA. {copy.copyright}</span>
        <div><Link href="/privacy-policy">{copy.privacy}</Link><Link href="/terms-of-service">{copy.terms}</Link></div>
        <span>{copy.principles}</span>
      </div>
    </footer>
  );
}
