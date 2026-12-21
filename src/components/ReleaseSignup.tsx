"use client";

import Image from "next/image";
import { ArrowRight, MailCheck, X } from "lucide-react";
import { createContext, useContext, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { KeycapsPreview } from "./KeycapsPreview";
import { MonochromePadSurface } from "./MonochromePadSurface";
import { keycapsCollectionCopy, type KeycapsCollection } from "@/lib/keycaps-collection-copy";
import { featuredArtist } from "@/lib/artist-editions";
import { useLocale } from "./LocaleProvider";
import { NewsletterForm } from "./NewsletterForm";
import styles from "./ReleaseSignup.module.css";

const messages = {
  zh: {
    title: "订阅发售提醒", close: "关闭",
    brand: "接收 KIKORA 的新作预览、画师故事和发售消息。",
    core: "接收 Core 基础系列的设计故事、发售消息和 KIKORA 新作预览。",
    keycaps: "接收键帽系列的设计手记、发售消息和 KIKORA 新作预览。",
    artist: "接收 Artist 001 的发售消息，以及 KIKORA 的新作预览。",
    sent: "欢迎加入 KIKORA",
    confirmation: "英文欢迎信已发出。点击信件顶部的 Chinese 即可阅读中文版。",
    back: "返回作品",
  },
  en: {
    title: "Get release updates", close: "Close",
    brand: "Get KIKORA previews, artist stories and upcoming release dates.",
    core: "Get the story behind Core, release news and new KIKORA previews.",
    keycaps: "Get keycap design notes, release news and previews of upcoming KIKORA editions.",
    artist: "Get release news for Artist 001 and previews of upcoming KIKORA editions.",
    sent: "Welcome to KIKORA",
    confirmation: "Your welcome email is on its way. Check your inbox.",
    back: "Back to the artwork",
  },
  ja: {
    title: "発売情報を受け取る", close: "閉じる",
    brand: "KIKORA の新作プレビューや作家の物語、発売情報をお届けします。",
    core: "Core のデザインにまつわる物語や発売情報、KIKORA の新作プレビューをお届けします。",
    keycaps: "キーキャップの制作ノートや発売情報と、KIKORA の新作プレビューをお届けします。",
    artist: "Artist 001 の発売情報と、KIKORA の新作プレビューをお届けします。",
    sent: "KIKORA へようこそ",
    confirmation: "英語のウェルカムメールをお送りしました。メール上部の Japanese から日本語版をお読みいただけます。",
    back: "作品に戻る",
  },
};

type Edition = "brand" | "core" | "artist" | KeycapsCollection;
type ReleaseSignupProps = {
  edition?: Edition;
  label?: string;
  className?: string;
  inline?: boolean;
  onOpen?: () => void;
};

const SignupContext = createContext<((edition: Edition) => void) | null>(null);

export function ReleaseSignupProvider({ children }: { children: ReactNode }) {
  const [edition, setEdition] = useState<Edition | null>(null);
  return <SignupContext.Provider value={setEdition}>
    {children}
    {edition && <SignupDialog edition={edition} onClose={() => setEdition(null)} />}
  </SignupContext.Provider>;
}

export function ReleaseSignup({ edition = "brand", label, className, inline, onOpen }: ReleaseSignupProps) {
  const open = useContext(SignupContext);
  const copy = messages[useLocale()];
  if (!open) throw new Error("ReleaseSignup requires ReleaseSignupProvider");
  return <button type="button" className={className} aria-haspopup="dialog" data-release={edition}
    onClick={() => { onOpen?.(); open(edition); }}>
    {label ?? copy.title}{!inline && <ArrowRight size={18} aria-hidden="true" />}
  </button>;
}

function ReleaseArt({ edition }: { edition: Edition }) {
  const locale = useLocale();
  if (edition === "artist") return <div className={styles.art}>
    <Image src={featuredArtist.original} alt="" fill unoptimized />
    <div className={styles.credit}>
      <strong>ARTIST 001</strong>
      <span>{featuredArtist[locale].credit} <b lang="zh-CN">{featuredArtist.artist}</b></span>
    </div>
  </div>;

  return <div className={styles.art} aria-hidden="true">
    {edition === "brand" ? <div className={styles.signature}>
      <Image src="/brand/kikora-wordmark-light.svg" alt="" width={226} height={87} />
    </div> : edition === "core" ? <div className={styles.pad}><MonochromePadSurface tone="black" /></div>
      : <div className={styles.keys}><KeycapsPreview collection={edition} /></div>}
    <div className={styles.credit}>
      <strong>{edition === "brand" ? "KIKORA" : edition === "core" ? "CORE" : keycapsCollectionCopy[locale].collections[edition].name}</strong>
      {edition === "core" && <span>490 × 420 mm</span>}
    </div>
  </div>;
}

function SignupDialog({ edition, onClose }: { edition: Edition; onClose: () => void }) {
  const copy = messages[useLocale()];
  const intro = edition === "set" || edition === "artisan" ? copy.keycaps : copy[edition];
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [sent, setSent] = useState(false);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    panel.showModal();
    panel.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
  }, []);

  return (
    <dialog ref={dialog} id={id} onClose={onClose} className={styles.dialog} aria-labelledby={`${id}-title`}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className={styles.layout}>
        <ReleaseArt edition={edition} />
        <div className={styles.body}>
          <Image className={styles.logo} src="/brand/kikora-wordmark-light.svg" alt="KIKORA" width={91} height={35} />
          <div aria-live="polite" aria-atomic="true">
            {sent && <MailCheck aria-hidden="true" size={32} strokeWidth={1.4} />}
            <h2 id={`${id}-title`}>{sent ? copy.sent : copy.title}</h2>
            <p>{sent ? copy.confirmation : intro}</p>
          </div>
          {sent ? <button className={styles.done} type="button" onClick={() => dialog.current?.close()}>
            {copy.back}<ArrowRight size={18} aria-hidden="true" />
          </button> : <NewsletterForm light stacked onSubscribed={() => setSent(true)} />}
        </div>
        <button type="button" className={styles.close} aria-label={copy.close} title={copy.close}
          onClick={() => dialog.current?.close()}><X size={21} strokeWidth={1.6} /></button>
      </div>
    </dialog>
  );
}
