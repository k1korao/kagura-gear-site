import { htmlLanguages, type Locale } from "./locale";
import { newsletterEmailCopy } from "./newsletter-copy";
import { absoluteUrl, siteConfig } from "./site";

export function buildWelcomeEmail(locale: Locale) {
  const copy = newsletterEmailCopy[locale];
  const languages: Locale[] = locale === "ja" ? ["ja", "en", "zh"] : locale === "zh" ? ["zh", "en"] : ["en", "zh"];
  const secondary = languages.slice(1);
  const home = absoluteUrl();
  const artist = absoluteUrl("/explore/glass/artist?art=artist-001");
  const glass = absoluteUrl("/explore/glass");
  const keycaps = absoluteUrl("/explore/keycaps");
  const heroAlt = {
    zh: "Artist 001 玻璃鼠标垫设计预览，画师：电音蟑螂",
    en: "Artist 001 glass mousepad preview, illustrated by 电音蟑螂",
    ja: "Artist 001 ガラスマウスパッドのデザインプレビュー。イラスト：电音蟑螂",
  }[locale];
  const address = siteConfig.supportEmail;
  const text = [
    ...languages.flatMap(language => {
      const line = newsletterEmailCopy[language];
      return [line.heading, line.status, "", line.story, line.next, ""];
    }),
    copy.action, artist, "", copy.glass, glass, copy.keycaps, keycaps, "",
    "KIKORA STUDIO", address, "", ...languages.map(language => newsletterEmailCopy[language].unsubscribe),
  ].join("\n");

  // Use only fixed, localized copy and first-party links. Keep a solid fallback
  // for mail clients that ignore gradients, images or dark-mode styles.
  const pearl = "background-color:#dfe8ec;background-image:linear-gradient(112deg,#b8d4dc,#f5e5e8 22%,#d8d4eb 40%,#e3f6ef 62%,#bfdae0 80%,#f4e1ef)";
  const link = "color:#20242b;font-weight:600;text-decoration:none";
  const html = `<!doctype html>
<html lang="${htmlLanguages[locale]}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${copy.subject}</title>
<style>
@media only screen and (max-width:520px) {
  .sheet {padding:0!important}
  .inset {padding-left:24px!important;padding-right:24px!important}
  .headline {font-size:26px!important}
}
@media (prefers-color-scheme:dark) {
  .sheet {background-color:#121316!important}
  .paper {background-color:#202125!important;color:#eeeeef!important}
  .paper a:not(.pearl) {color:#e2e9ef!important}
  .notes,.notes a {color:#c1c4c8!important}
  .pearl {color:#16181c!important}
}
</style></head>
<body style="margin:0;padding:0;background-color:#eeeff1;color:#191a20;font-family:Arial,'PingFang SC','Hiragino Sans','Microsoft YaHei',sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${copy.preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="sheet" align="center" bgcolor="#eeeff1" style="padding:28px 12px">
<table role="presentation" class="paper" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:600px;text-align:left;color:#191a20">
<tr><td class="inset" bgcolor="#000000" style="padding:14px 40px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="122"><a href="${home}"><img src="${absoluteUrl("/brand/kikora-kunai-social.png")}" width="112" height="59" alt="KIKORA" style="display:block;color:#fff;border:0;font-size:18px"></a></td>
<td align="right" style="font:12px/1.5 Arial,sans-serif;color:#f2f4f7">STUDIO LETTER &nbsp;/&nbsp; 01</td>
</tr></table>
</td></tr>
<tr><td bgcolor="#dfe8ec">
<a href="${artist}" style="${link}"><img alt="${heroAlt}" src="${absoluteUrl("/images/studio-letter-001.jpg")}" width="600" style="display:block;width:100%;max-width:600px;height:auto;border:0;color:#15191f;font:14px/1.8 Arial,sans-serif"></a>
</td></tr>
<tr><td class="inset" style="padding:30px 40px 0">
<p style="margin:0 0 12px;font-size:13px;line-height:1.5;font-weight:600"><span style="background-color:#c6e3dd;color:#162c29;padding:4px 9px;border-radius:3px">${copy.status}</span></p>
<h1 class="headline" style="margin:0;font-size:34px;line-height:1.3;font-weight:600">${copy.heading}</h1>
</td></tr>
<tr><td class="inset" style="padding:18px 40px 24px;font-size:16px;line-height:1.85">
<p style="margin:0 0 12px">${copy.story}</p>
<p style="margin:0 0 20px">${copy.next}</p>
${secondary.map(language => {
    const other = newsletterEmailCopy[language];
    return `<div lang="${htmlLanguages[language]}" style="border-top:1px solid #cdd3d8;margin:0 0 22px;padding-top:18px">
<h2 style="margin:0 0 8px;font-size:20px;line-height:1.4;font-weight:600">${other.heading}</h2>
<p style="margin:0;font-size:15px;line-height:1.65">${other.story} ${other.next}</p>
</div>`;
  }).join("")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="center" bgcolor="#dfe8ec" style="${pearl};border:1px solid #bdc7d0;border-radius:4px">
<a class="pearl" href="${artist}" style="${link};display:block;font-size:16px;line-height:24px;padding:14px 16px">${locale === "zh" ? "预览 / Preview Artist 001" : locale === "en" ? "Preview Artist 001 / 预览" : copy.action} &nbsp; &rarr;</a>
</td></tr></table>
<p style="margin:22px 0 0;text-align:center;font-size:14px">
<a href="${glass}" style="${link}">${copy.glass}</a>
<span style="color:#94969f">&nbsp; / &nbsp;</span>
<a href="${keycaps}" style="${link}">${copy.keycaps}</a></p>
</td></tr>
<tr><td class="notes inset" style="border-top:1px solid #d7d9dc;padding:22px 40px 28px;color:#555963;font-size:13px;line-height:1.8">
${languages.map(language => `<p lang="${htmlLanguages[language]}" style="margin:0 0 6px">${newsletterEmailCopy[language].unsubscribe}</p>`).join("")}
<a href="mailto:${address}?subject=UNSUBSCRIBE" style="color:#505560;text-decoration:underline">${copy.stop}</a>
&nbsp; / &nbsp; <a href="mailto:${address}" style="color:#505560;text-decoration:none">${address}</a>
</td></tr>
</table></td></tr></table></body></html>`;
  return { subject: copy.subject, html, text };
}
