"use client";

import { Check, Copy, RotateCcw, Shuffle, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useLocale } from "./LocaleProvider";
import { LogoKeyGlyph, type LogoKeyLetter } from "./LogoKeyGlyph";
import styles from "./HeroDeck.module.css";

const TARGET = "KIKORA";
const INITIAL: LogoKeyLetter[] = ["R", "K", "A", "I", "O", "K"];
// Deliberately not part of the private, unissued inventory.
const PREVIEW = "DEMO-K7X2-9QAR-V4CM";
const copy = {
  zh: {
    label: "拼字领券", hint: "按顺序输入 KIKORA，解锁一张优惠券预览。", display: "拼写 KIKORA",
    clear: "清空输入", shuffle: "打乱键位", play: "按下",
    wrong: "顺序不对，再试试 K I K O R A。", preview: "预览券", unlocked: "拼写成功",
    terms: "活动尚未开启。正式券可在结账时抵扣，示例码不可使用。",
    copy: "复制示例码", copied: "已复制", manual: "请选中示例码手动复制。", again: "再玩一次",
  },
  en: {
    label: "Coupon preview", hint: "Spell KIKORA to reveal a preview coupon.", display: "Spell KIKORA",
    clear: "Clear input", shuffle: "Shuffle keys", play: "Press",
    wrong: "Not quite. Try K I K O R A.", preview: "Preview only", unlocked: "You got it",
    terms: "The offer is not live. Only official codes will give a discount at checkout.",
    copy: "Copy demo code", copied: "Copied", manual: "Select the demo code to copy it.", again: "Play again",
  },
  ja: {
    label: "クーポン体験", hint: "KIKORA と入力してクーポンをプレビュー。", display: "KIKORA と入力",
    clear: "入力を消去", shuffle: "キーを並べ替える", play: "キー",
    wrong: "順番が違います。K I K O R A と入力してください。", preview: "プレビュー", unlocked: "クリア",
    terms: "キャンペーン開始前です。会計時に割引が適用されるのは正式なコードのみです。",
    copy: "見本をコピー", copied: "コピーしました", manual: "コードを選択してコピーしてください。", again: "もう一度遊ぶ",
  },
};

function shuffle(keys: LogoKeyLetter[]) {
  const next = [...keys];
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  if (next.join("") !== TARGET && next.join("") !== keys.join("")) return next;
  return keys.join("") === INITIAL.join("") ? [...INITIAL].reverse() : INITIAL;
}

export function CouponKeyboard({ label, onFocus }: { label: string; onFocus: () => void }) {
  const text = copy[useLocale()];
  const hint = useId();
  const input = useRef<HTMLInputElement>(null);
  const ticket = useRef<HTMLDivElement>(null);
  const [keys, setKeys] = useState(INITIAL);
  const [letters, setLetters] = useState("");
  const [feedback, setFeedback] = useState<"copy" | "copied" | "manual">("copy");
  const solved = letters === TARGET;
  const wrong = letters.length === TARGET.length && !solved;

  useEffect(() => {
    if (solved) ticket.current?.focus({ preventScroll: true });
  }, [solved]);

  function restart(mix: boolean) {
    if (mix) setKeys(shuffle(keys));
    setLetters("");
    setFeedback("copy");
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  }

  function type(value: string) {
    setLetters(value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, TARGET.length));
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(PREVIEW);
      setFeedback("copied");
    } catch {
      setFeedback("manual");
    }
  }

  return (
    <div id="kikora-play" className={styles.keys} role="group" aria-label={label} onFocus={onFocus}
      onKeyDown={event => {
        if (solved || event.ctrlKey || event.altKey || event.metaKey || event.nativeEvent.isComposing) return;
        if (event.target === input.current && event.key !== "Escape") return;
        if (/^[a-z]$/i.test(event.key)) {
          event.preventDefault();
          type((wrong ? "" : letters) + event.key);
        } else if (event.key === "Backspace") {
          event.preventDefault();
          type(letters.slice(0, -1));
        } else if (event.key === "Escape") restart(false);
      }}>
      <div className={styles.keyboardLabel}>
        <span>KIKORA PLAY</span>
        {solved ? <span>{text.unlocked}</span> :
          <button type="button" onClick={() => restart(true)} aria-label={text.shuffle} title={text.shuffle}><Shuffle size={18} /></button>}
      </div>
      {solved ? (
        <>
          <div ref={ticket} role="status" tabIndex={-1} className={styles.ticket}>
            <div><strong>KIKORA</strong><span>{text.preview}</span></div>
            <code dir="ltr">{PREVIEW}</code>
          </div>
          <div className={styles.ticketActions}>
            <button type="button" className={styles.copyButton} onClick={copyCode}>
              {feedback === "copied" ? <Check size={18} /> : <Copy size={18} />}
              {feedback === "copied" ? text.copied : text.copy}
            </button>
            <button type="button" onClick={() => restart(true)} aria-label={text.again} title={text.again}><RotateCcw size={18} /></button>
          </div>
          <p className={styles.feedback} aria-live="polite">{feedback === "manual" ? text.manual : text.terms}</p>
        </>
      ) : (
        <>
          <p className={styles.hint} id={hint}>{text.hint}</p>
          <div className={styles.screen} data-error={wrong}>
            <input className={styles.lettering} ref={input} value={letters} placeholder="_ _ _ _ _ _"
              onChange={event => type(wrong && event.target.value.length > TARGET.length ? event.target.value.slice(-1) : event.target.value)} aria-label={text.display} aria-describedby={hint}
              aria-invalid={wrong} autoCorrect="off" autoCapitalize="characters" autoComplete="off" spellCheck={false} />
            <span aria-hidden="true">{letters.length} / 6</span>
            <button type="button" className={styles.clear} aria-label={text.clear} disabled={!letters} onClick={() => restart(false)}><X size={19} /></button>
          </div>
          <div className={styles.row}>
            {keys.map((key, index) => {
              const emblem = index === keys.indexOf("K");
              return (
                <button key={index} type="button" className={styles.key} data-hot={emblem}
                  onClick={() => type((wrong ? "" : letters) + key)} aria-label={text.play + " " + key}>
                  <span className={styles.keyGlyph}><LogoKeyGlyph letter={key} variant={emblem ? "emblem" : "letter"} /></span>
                  <small aria-hidden="true">{key}</small>
                </button>
              );
            })}
          </div>
          <div className={styles.feedback} aria-live="polite">
            {wrong ? <button type="button" onClick={() => restart(false)}><RotateCcw size={15} />{text.wrong}</button> :
              <><span>{text.label}</span><span>DEMO</span></>}
          </div>
        </>
      )}
    </div>
  );
}
