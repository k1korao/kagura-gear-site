"use client";

import Link from "next/link";
import { ProductActions } from "./ProductActions";
import { useLocale } from "@/components/LocaleProvider";
import { KeycapsPreview } from "./KeycapsPreview";
import { keycapsCollectionCopy, keycapsCollectionIds, type KeycapsCollection } from "@/lib/keycaps-collection-copy";
import styles from "./KeycapsCollectionExperience.module.css";

export function KeycapsCollectionExperience({ collection }: { collection: KeycapsCollection }) {
  const copy = keycapsCollectionCopy[useLocale()];
  const selected = copy.collections[collection];

  return <div className={styles.root}>
    <div className={styles.topbar}>
      <Link href="/explore/keycaps" className={styles.back}>← {copy.allKeycaps}</Link>
      <nav className={styles.tabs} aria-label={copy.hubTitle}>
        {keycapsCollectionIds.map(id => <Link key={id} href={`/explore/keycaps/${id}`} aria-current={collection === id ? "page" : undefined}>{copy.collections[id].name}</Link>)}
      </nav>
    </div>
    <section className={styles.stage} aria-labelledby="keycaps-title">
      <div className={`${styles.visual} ${styles[collection]}`} role="img" aria-label={selected.preview}>
        <span className={styles.visualIndex}>{collection === "set" ? "01" : "02"} / {selected.study}</span>
        <KeycapsPreview collection={collection} />
        <span className={styles.previewLabel}>{copy.previewLabel}</span>
      </div>
      <div className={styles.info}>
        <p className={styles.kicker}>{selected.direction}</p>
        <h1 id="keycaps-title">{selected.name}</h1>
        <span className={styles.status}>{copy.developing}</span>
        <p className={styles.story}>{selected.story}</p>
        <ProductActions className={styles.primaryButton} label={copy.release} edition={collection} />
        <p className={styles.note}>{copy.conceptNote}</p>
      </div>
    </section>
  </div>;
}
