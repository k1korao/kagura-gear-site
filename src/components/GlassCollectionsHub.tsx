"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { glassCollectionCopy, glassCollectionIds, isGlassCollection } from "@/lib/glass-collection-copy";
import { featuredArtist } from "@/lib/artist-editions";
import { productCopy } from "@/lib/product-copy";
import styles from "./GlassCollectionsHub.module.css";

export function GlassCollectionsHub() {
  const locale = useLocale();
  const copy = glassCollectionCopy[locale];
  const product = productCopy[locale];
  const router = useRouter();

  useEffect(() => {
    function openLegacyCollection() {
      const collection = window.location.hash.slice(1);
      if (isGlassCollection(collection)) {
        router.replace(`/explore/glass/${collection}${window.location.search}`);
      }
    }
    openLegacyCollection();
    window.addEventListener("hashchange", openLegacyCollection);
    window.addEventListener("popstate", openLegacyCollection);
    return () => {
      window.removeEventListener("hashchange", openLegacyCollection);
      window.removeEventListener("popstate", openLegacyCollection);
    };
  }, [router]);

  return <div className={styles.root}>
    <header className={styles.heading}>
      <Link href="/#discover" className={styles.back}>← {product.experience.allCollections}</Link>
      <p>{copy.hubLabel}</p>
      <h1>{copy.hubTitle}</h1>
      <div className={styles.intro}><span>{product.categories.glass}</span><p>{copy.hubDescription}</p></div>
    </header>
    <div className={styles.collections}>
      {glassCollectionIds.map((id, index) => <Link key={id} href={`/explore/glass/${id}`} className={`${styles.collection} ${styles[id]}`}>
        <div className={styles.visual} aria-hidden="true">
          <span className={styles.index}>0{index + 1} / {id.toUpperCase()}</span>
          {id === "core" ? <div className={styles.corePad}><i /><span>KIKORA / CORE</span></div> : <div className={styles.artistPad}><Image src={featuredArtist.image} alt="" fill unoptimized style={{ objectFit: "contain" }} /></div>}
          <span className={styles.mode}>{copy.interactions[index]}</span>
          <span className={styles.arrow}>↗</span>
        </div>
        <div className={styles.caption}><p>{copy.directions[index]}</p><h2>{product.collections[index].name}</h2><p className={styles.description}>{product.collections[index].description}</p><span className={styles.enter}>{copy.enter} <span aria-hidden="true">↗</span></span></div>
      </Link>)}
    </div>
    <p className={styles.note}>{product.experience.conceptNote}</p>
  </div>;
}
