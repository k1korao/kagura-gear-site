export const featuredArtist = {
  id: "artist-001", image: "/images/artist-001-glass.webp", original: "/images/artist-001.webp", color: "#050505",
  artist: "电音蟑螂", width: 1446, height: 1088,
  palette: ["#171519", "#e7e4e4", "#ed0b17"],
  en: { name: "Artist 001", note: "A silver-haired figure amid black shards and scarlet flames.", credit: "Illustration by", action: "Explore Artist 001", teaser: "Scarlet fire cuts across a field of black and silver. The first KIKORA Artist illustration, imagined on glass.", original: "View artwork" },
  zh: { name: "Artist 001", note: "银发与赤瞳，穿过黑色碎片与猩红火焰。", credit: "画师", action: "探索画师首作", teaser: "黑白碎片间，一抹猩红从瞳孔一路烧到画面边缘。KIKORA 画师系列首作，把漫画里最有张力的一帧留在你的桌面。", original: "查看原画" },
  ja: { name: "Artist 001", note: "黒い破片と紅い炎の中に浮かぶ銀髪と赤い瞳。", credit: "イラスト", action: "作品 001 を見る", teaser: "銀髪と黒い破片を貫く真紅の炎。KIKORA の Artist シリーズ第一作で、漫画の一瞬をデスクに。", original: "原画を見る" },
} as const;

// Reserved positions have no artwork, attribution or product information.
export const artistEditions = [
  featuredArtist,
  { id: "artist-002", color: "#d2d2cf" },
  { id: "artist-003", color: "#d2d2cf" },
  { id: "artist-004", color: "#d2d2cf" },
] as const;

export const defaultArtistIndex = 0;

export type PadAngle = { x: number; y: number; z: number };
export type DialControls = {
  inspect: boolean;
  back: boolean;
  angle: PadAngle;
  toggle: () => void;
  rotate: (angle: PadAngle) => void;
};

const limit = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export function rotatePad(angle: PadAngle, dx: number, dy: number): PadAngle {
  return { ...angle, x: limit(angle.x - dy, -45, 76), y: limit(angle.y + dx, -52, 52) };
}
