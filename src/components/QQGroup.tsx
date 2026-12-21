"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";
import { useLocale } from "./LocaleProvider";
import styles from "./QQGroup.module.css";

const labels = {
  en: { name: "QQ group", copy: "Copy QQ group number", copied: "Copied", manual: "Select the number to copy it" },
  zh: { name: "QQ 群", copy: "复制 QQ 群号", copied: "已复制", manual: "请手动复制群号" },
  ja: { name: "QQグループ", copy: "QQグループ番号をコピー", copied: "コピーしました", manual: "番号を選択してコピーしてください" },
};

export function QQGroup({ compact = false }: { compact?: boolean }) {
  const text = labels[useLocale()];
  const [result, setResult] = useState<"copied" | "manual" | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copyNumber() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(siteConfig.qqGroup);
      setResult("copied");
    } catch {
      setResult("manual");
    }
    timer.current = setTimeout(() => setResult(null), 3000);
  }

  return (
    <div className={compact ? styles.compact : styles.contact}>
      <span>{text.name}</span>
      <strong>{siteConfig.qqGroup}</strong>
      <button type="button" aria-label={text.copy} title={text.copy} onClick={copyNumber}>
        {result === "copied" ? <Check size={17} /> : <Copy size={17} />}
      </button>
      <span className={styles.feedback} role="status">{result && text[result]}</span>
    </div>
  );
}
