"use client";

import Image from "next/image";
import { ArrowRight, MailCheck, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { featuredArtist } from "@/lib/artist-editions";
import { useLocale } from "./LocaleProvider";
import { NewsletterForm } from "./NewsletterForm";
import styles from "./ReleaseSignup.module.css";

const messages = {
  zh: {
    intro: "接收 Artist 001 的发售消息，以及 KIKORA 的新作预览。",
    sent: "欢迎加入 KIKORA",
    confirmation: "欢迎邮件已发出，请查看你的收件箱。",
    back: "返回作品",
  },
  en: {
    intro: "Get release news for Artist 001 and previews of upcoming KIKORA editions.",
    sent: "Welcome to KIKORA",
    confirmation: "Your welcome email is on its way. Check your inbox.",
    back: "Back to the artwork",
  },
  ja: {
    intro: "Artist 001 の発売情報と、KIKORA の新作プレビューをお届けします。",
    sent: "KIKORA へようこそ",
    confirmation: "ウェルカムメールを送信しました。受信トレイをご確認ください。",
    back: "作品に戻る",
  },
};

type ReleaseSignupProps = { label: string; closeLabel: string; className: string };

export function ReleaseSignup({ label, closeLabel, className }: ReleaseSignupProps) {
  const locale = useLocale();
  const copy = messages[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [sent, setSent] = useState(false);

  function open() {
    const panel = dialog.current;
    if (!panel) return;
    panel.showModal();
    panel.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
  }

  return <>
    <button type="button" className={className} aria-haspopup="dialog" aria-controls={id} onClick={open}>
      {label}<ArrowRight size={18} aria-hidden="true" />
    </button>
    <dialog ref={dialog} id={id} className={styles.dialog} aria-labelledby={`${id}-title`}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.layout}>
        <div className={styles.art}>
          <Image src={featuredArtist.original} alt="" fill unoptimized />
          <div className={styles.credit}>
            <strong>ARTIST 001</strong>
            <span>{featuredArtist[locale].credit} <b lang="zh-CN">{featuredArtist.artist}</b></span>
          </div>
        </div>
        <div className={styles.body}>
          <Image className={styles.logo} src="/brand/kikora-wordmark-light.svg" alt="KIKORA" width={91} height={35} />
          <div aria-live="polite" aria-atomic="true">
            {sent && <MailCheck aria-hidden="true" size={32} strokeWidth={1.4} />}
            <h2 id={`${id}-title`}>{sent ? copy.sent : label}</h2>
            <p>{sent ? copy.confirmation : copy.intro}</p>
          </div>
          {sent ? <button className={styles.done} type="button" onClick={() => dialog.current?.close()}>
            {copy.back}<ArrowRight size={18} aria-hidden="true" />
          </button> : <NewsletterForm light stacked onSubscribed={() => setSent(true)} />}
        </div>
        <button type="button" className={styles.close} aria-label={closeLabel} title={closeLabel}
          onClick={() => dialog.current?.close()}><X size={21} strokeWidth={1.6} /></button>
      </div>
    </dialog>
  </>;
}
