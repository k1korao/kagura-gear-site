import { htmlLanguages, type Locale } from "@/lib/locale";
import { navigationCopy } from "@/lib/navigation-copy";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const searchAppearanceCopy = {
  en: {
    title: "Glass Mousepads, Keycaps & Artist Editions",
    description: "Meet KIKORA (Kikora Gear): glass mousepads and keycaps inspired by games, anime and independent art. Explore Core, Artist and Cover collections, Keycaps Set and Artisan Keycaps, and the story behind the brand.",
    imageAlt: "KIKORA wordmark with kunai and chain on a black background",
  },
  zh: {
    title: "玻璃鼠标垫、键帽与画师系列",
    description: "探索 KIKORA 受游戏、动漫和独立艺术启发的桌面收藏。浏览 Core、Artist 和 Cover 玻璃鼠标垫、键帽套装与个性键帽，了解品牌故事。",
    imageAlt: "黑色背景上带有苦无和锁链的 KIKORA 字标",
  },
  ja: {
    title: "ガラスマウスパッド・キーキャップとアート",
    description: "ゲームやアニメ、独立した作家の表現から生まれるKIKORA（Kikora Gear）。ガラスマウスパッドのCore・Artist・Coverシリーズ、キーキャップセット、アーティザンキーキャップとブランドの物語をご紹介します。",
    imageAlt: "黒い背景に苦無とチェーン付きの KIKORA ワードマーク",
  },
} satisfies Record<Locale, { title: string; description: string; imageAlt: string }>;

export function homeStructuredData(locale: Locale) {
  const copy = searchAppearanceCopy[locale];
  const navigation = navigationCopy[locale];
  const homeUrl = absoluteUrl();
  const organizationId = `${homeUrl}#organization`;
  const websiteId = `${homeUrl}#website`;
  const imageId = `${homeUrl}#primary-image`;
  const links = [
    { name: navigation.glass, path: "/explore/glass" },
    ...navigation.collections.map((collection) => ({
      name: collection.label,
      path: `/explore/glass/${collection.id}`,
    })),
    { name: navigation.keycaps, path: "/explore/keycaps" },
    ...navigation.keycapCollections.map(collection => ({
      name: collection.label,
      path: `/explore/keycaps/${collection.id}`,
    })),
    { name: navigation.about, path: "/about" },
    { name: navigation.contact, path: "/contact" },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        alternateName: "Kikora Gear",
        url: homeUrl,
        logo: absoluteUrl("/brand/kikora-kunai-icon.png"),
        description: copy.description,
        email: siteConfig.supportEmail,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        alternateName: ["Kikora Gear", "kikoragear.com"],
        url: homeUrl,
        description: copy.description,
        publisher: { "@id": organizationId },
        inLanguage: Object.values(htmlLanguages),
      },
      {
        "@type": "ImageObject",
        "@id": imageId,
        url: absoluteUrl(siteConfig.ogImage),
        contentUrl: absoluteUrl(siteConfig.ogImage),
        caption: copy.imageAlt,
        width: siteConfig.ogImageWidth,
        height: siteConfig.ogImageHeight,
      },
      {
        "@type": "WebPage",
        "@id": `${homeUrl}#webpage`,
        url: homeUrl,
        name: `KIKORA (Kikora Gear) | ${copy.title}`,
        description: copy.description,
        inLanguage: htmlLanguages[locale],
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: { "@id": imageId },
        significantLink: links.map(({ path }) => absoluteUrl(path)),
      },
      {
        "@type": "ItemList",
        "@id": `${homeUrl}#site-navigation`,
        name: navigation.primary,
        numberOfItems: links.length,
        itemListElement: links.map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          url: absoluteUrl(path),
        })),
      },
    ],
  };
}
