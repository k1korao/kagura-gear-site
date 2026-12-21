import type { Locale } from "@/lib/locale";

export const glassCollectionIds = ["core", "artist"] as const;
export type GlassCollection = (typeof glassCollectionIds)[number];
export function isGlassCollection(value: string): value is GlassCollection {
  return glassCollectionIds.includes(value as GlassCollection);
}

const en = {
  hubLabel: "GLASS / TWO PERSPECTIVES",
  hubTitle: "Find your kind of glass.",
  hubDescription: "Core keeps the surface quiet. Artist turns it into a canvas for original illustrations.",
  enter: "Explore collection",
  directions: ["Form & focus", "Art & expression"],
  interactions: ["Explore the form", "Step into the gallery"],
};
const zh: typeof en = {
  hubLabel: "玻璃鼠标垫 / 两种表达",
  hubTitle: "找到属于你的那一面。",
  hubDescription: "Core 基础系列为桌面留白，Artist 画师系列让原创插画铺满整张玻璃垫。",
  enter: "进入系列",
  directions: ["形态与专注", "画师与表达"],
  interactions: ["近看形态", "进入画师展台"],
};

const ja: typeof en = {
  hubLabel: "ガラスマウスパッド / 2つの表現",
  hubTitle: "あなたらしい一枚を。",
  hubDescription: "余白を大切にした Core と、作家の世界を描いた Artist。二つのガラスマウスパッドからお選びください。",
  enter: "シリーズを見る",
  directions: ["かたちと集中", "アートと表現"],
  interactions: ["かたちを見つめる", "ギャラリーへ"],
};
export const glassCollectionCopy: Record<Locale, typeof en> = { en, ja, zh };
