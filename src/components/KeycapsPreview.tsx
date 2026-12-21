import { KaguraWordmark } from "./KaguraWordmark";
import type { KeycapsCollection } from "@/lib/keycaps-collection-copy";
import styles from "./KeycapsCollectionExperience.module.css";

const keyRows = [
  ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "−"],
  ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "⌫"],
  ["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "↵"],
  ["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "↑", "shift"],
  ["ctrl", "⌘", "alt", "KIKORA", "alt", "←", "↓", "→"],
];

export function KeycapsPreview({ collection }: { collection: KeycapsCollection }) {
  return collection === "set" ? <div className={styles.setScene} aria-hidden="true">
    <div className={styles.keyboard}>
      {keyRows.map((row, index) => <div key={index} className={styles.keyRow}>
        {row.map((legend, keyIndex) => <div key={`${index}-${keyIndex}`} className={`${styles.key} ${legend === "KIKORA" ? styles.spacebar : ""} ${index === 0 && keyIndex === 0 ? styles.accent : ""}`}>{legend === "KIKORA" ? <KaguraWordmark className={styles.brandMark} /> : <span>{legend}</span>}</div>)}
      </div>)}
    </div>
  </div> : <div className={styles.artisanScene} aria-hidden="true">
    <div className={styles.artisanKey}><i>↗</i><KaguraWordmark className={styles.brandMark} /></div>
    <div className={styles.artisanSmall} />
  </div>;
}
