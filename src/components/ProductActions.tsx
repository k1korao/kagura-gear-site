"use client";

import { Check, Copy, Share2, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { absoluteUrl } from "@/lib/site";
import { featuredArtist } from "@/lib/artist-editions";
import { keycapsCollectionCopy, type KeycapsCollection } from "@/lib/keycaps-collection-copy";
import { useLocale } from "./LocaleProvider";
import { ReleaseSignup } from "./ReleaseSignup";
import styles from "./ProductActions.module.css";

const labels = {
  zh: { share: "分享作品", copy: "复制链接", copied: "链接已复制", close: "关闭", manual: "请手动复制已选中的链接。" },
  en: { share: "Share product", copy: "Copy link", copied: "Link copied", close: "Close", manual: "Copy the selected link manually." },
  ja: { share: "作品をシェア", copy: "リンクをコピー", copied: "コピーしました", close: "閉じる", manual: "選択されたリンクをコピーしてください。" },
};

type ProductActionsProps = {
  edition: "artist" | "core" | KeycapsCollection;
  label: string;
  className: string;
};

export function ProductActions({ edition, label, className }: ProductActionsProps) {
  const locale = useLocale();
  const copy = labels[locale];
  const id = useId();
  const panel = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const isPad = edition === "artist" || edition === "core";
  const url = absoluteUrl(isPad ? `/explore/glass/${edition}${edition === "artist" ? "?art=" + featuredArtist.id : ""}` : `/explore/keycaps/${edition}`);
  const name = isPad ? (edition === "core" ? "Core" : featuredArtist[locale].name) : keycapsCollectionCopy[locale].collections[edition].name;
  const title = `KIKORA / ${name}`;

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    setStatus("idle");
    panel.current?.showModal();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("manual");
    }
  }

  return <>
    <div className={styles.actions} data-product={edition}>
      <ReleaseSignup className={className} label={label} edition={edition} />
      <button className={styles.share} type="button" onClick={share} title={copy.share} aria-label={copy.share}>
        <Share2 size={19} strokeWidth={1.7} aria-hidden="true" />
      </button>
    </div>
    <dialog className={styles.panel} ref={panel} aria-labelledby={id}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className={styles.content}>
        <button className={styles.close} type="button" onClick={() => panel.current?.close()} aria-label={copy.close} title={copy.close}><X size={20} /></button>
        <strong id={id}>{copy.share}</strong>
        <label htmlFor={`${id}-url`}>{title}</label>
        <input id={`${id}-url`} ref={field} readOnly value={url} onFocus={e => e.currentTarget.select()} />
        <button type="button" className={styles.copy} onClick={copyLink} aria-live="polite">
          {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
          {status === "copied" ? copy.copied : copy.copy}
        </button>
        {status === "manual" && <div role="status">{copy.manual}</div>}
      </div>
    </dialog>
  </>;
}
