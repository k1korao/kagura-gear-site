import type { Locale } from "@/lib/locale";

export const glassCollectionIds = ["core", "artist", "covers"] as const;
export type GlassCollection = (typeof glassCollectionIds)[number];
export function isGlassCollection(value: string): value is GlassCollection {
  return glassCollectionIds.includes(value as GlassCollection);
}

const en = {
  hubLabel: "GLASS / THREE PERSPECTIVES",
  hubTitle: "Find your kind of glass.",
  hubDescription: "Quiet essentials. A canvas for artists. A collection with its own sound. Three directions, each with a space of its own.",
  enter: "Explore collection",
  directions: ["Form & focus", "Art & expression", "Music & identity"],
  interactions: ["Explore the form", "Step into the gallery", "Explore the preview"],
  allGlass: "All glass collections",
  coverLabel: "COVER SERIES / ONE ARTWORK, ONE MOUSEPAD",
  coverIntro: "A first look at the Cover direction, featuring KIKORA’s signature K. Artwork and editions are in development.",
  viewer: "Cover series glass mousepad featuring the KIKORA single K logo.",
  previous: "Previous mousepad",
  next: "Next mousepad",
  help: "KIKORA / IDENTITY PREVIEW",
  edition: "EDITION",
  artwork: "Artwork",
  collectionEnd: "You’ve reached the end of the collection.",
};
const zh: typeof en = {
  hubLabel: "玻璃鼠标垫 / 三种表达",
  hubTitle: "找到属于你的那一面。",
  hubDescription: "专注纯粹形态，收藏画师表达，或把音乐与角色带上桌面。三个系列，各自展开。",
  enter: "进入系列",
  directions: ["形态与专注", "画师与表达", "音乐与标志"],
  interactions: ["近看形态", "滑动浏览画师系列", "查看封面设计"],
  allGlass: "全部玻璃鼠标垫系列",
  coverLabel: "COVER 专辑系列 / 一幅作品，一张鼠标垫",
  coverIntro: "从 KIKORA 的字母 K 出发，探索专辑封面与桌面设计。作品仍在开发中。",
  viewer: "印有 KIKORA 字母 K 的封面系列玻璃鼠标垫。",
  previous: "上一张鼠标垫",
  next: "下一张鼠标垫",
  help: "KIKORA / 标志预览",
  edition: "独立款式",
  artwork: "画面",
  collectionEnd: "已经浏览到这个系列的最后一款。",
};

const ja: typeof en = {
  hubLabel: "ガラスマウスパッド / 3つの表現",
  hubTitle: "あなたらしい一枚を。",
  hubDescription: "かたちを突き詰める。アートを身近に置く。音楽とキャラクターの世界を楽しむ。それぞれのシリーズを、別々の空間でご覧ください。",
  enter: "シリーズを見る",
  directions: ["かたちと集中", "アートと表現", "音楽とブランド"],
  interactions: ["かたちを見つめる", "ギャラリーへ", "プレビューを見る"],
  allGlass: "ガラスマウスパッドの全シリーズ",
  coverLabel: "COVER シリーズ / 一つのアートから、一枚のパッドへ",
  coverIntro: "KIKORA の K ロゴを使った Cover シリーズの最初のプレビュー。アートワークとエディションは開発中です。",
  viewer: "KIKORA の K ロゴを使用した Cover シリーズのガラスマウスパッド。",
  previous: "前のマウスパッド",
  next: "次のマウスパッド",
  help: "KIKORA / ブランドプレビュー",
  edition: "エディション",
  artwork: "アートワーク",
  collectionEnd: "このシリーズの最後の一枚です。",
};
export const glassCollectionCopy: Record<Locale, typeof en> = { en, ja, zh };
