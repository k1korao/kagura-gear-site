import { htmlLanguages, type Locale } from "./locale";
import { letterLanguages, newsletterEmailCopy } from "./newsletter-copy";
import { absoluteUrl, siteConfig } from "./site";

const letterUrl = (locale: Locale) => absoluteUrl(`/letters/welcome/${locale}`);
const artist = absoluteUrl("/explore/glass/artist?art=artist-001");
const about = absoluteUrl("/about");
const address = siteConfig.supportEmail;

// The outgoing message is always English, independent of the storefront locale.
export function buildWelcomeEmail() {
  const copy = newsletterEmailCopy.en;
  const text = [
    "KIKORA STUDIO / LETTER 01",
    ...letterLanguages.map(({ locale, name }) => name + ": " + letterUrl(locale)),
    "", copy.heading, copy.status, "", ...copy.story.flatMap(paragraph => [paragraph, ""]),
    copy.next, "", "KIKORA STUDIO", "", copy.action, about,
    "", "Artist 001 / " + copy.credit, artist, "", copy.unsubscribe, address,
  ].join("\n");
  return { subject: copy.subject, html: renderStudioLetter("en", "email"), text };
}

export function renderStudioLetter(locale: Locale, format: "email" | "web") {
  const browser = format === "web";
  const copy = newsletterEmailCopy[locale];
  const home = absoluteUrl();
  const versions = letterLanguages.map(({ locale: target, name, native }) => {
    const selected = browser && locale === target;
    return `<a href="${letterUrl(target)}" hreflang="${htmlLanguages[target]}"${selected ? ' aria-current="page"' : ''} style="display:inline-block;color:#f4f5fa;font-size:14px;line-height:44px;padding:0 9px;text-decoration:${selected ? "underline" : "none"}">${browser ? native : name}</a>`;
  }).join('<span style="color:#878995">/</span>');

  // Use only fixed, localized copy and first-party links. Keep a solid fallback
  // for mail clients that ignore gradients, images or dark-mode styles.
  const pearl = "background-color:#dfe8ec;background-image:linear-gradient(112deg,#b8d4dc,#f5e5e8 22%,#d8d4eb 40%,#e3f6ef 62%,#bfdae0 80%,#f4e1ef)";
  const link = "color:#20242b;font-weight:600;text-decoration:none";
  return `<!doctype html>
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
  .languages a {padding:0 7px!important}
}
@media (prefers-color-scheme:dark) {
  .sheet {background-color:#121316!important}
  .paper {background-color:#202125!important;color:#eeeeef!important}
  .notes,.notes a {color:#c1c4c8!important}
  .pearl {color:#16181c!important}
}
</style></head>
<body style="margin:0;padding:0;background-color:#eeeff1;color:#191a20;font-family:Arial,'PingFang SC','Hiragino Sans','Microsoft YaHei',sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${copy.preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="sheet" align="center" bgcolor="#eeeff1" style="padding:28px 12px">
<table role="presentation" class="paper" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:600px;text-align:left;color:#191a20">
<tr><td class="inset" bgcolor="#000000" style="padding:10px 40px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="122"><a href="${home}"><img src="${absoluteUrl("/brand/kikora-kunai-social.png")}" width="112" height="59" alt="KIKORA" style="display:block;color:#fff;border:0;font-size:18px"></a></td>
<td align="right" style="font:12px/1.5 Arial,sans-serif;color:#f2f4f7">STUDIO LETTER &nbsp;/&nbsp; 01</td>
</tr></table>
<div class="languages" style="border-top:1px solid #38383c;margin-top:6px;text-align:center;white-space:nowrap">${versions}</div>
</td></tr>
<tr><td bgcolor="#dfe8ec" height="5" style="${pearl};height:5px;font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td class="inset" style="padding:30px 40px 0">
<p style="margin:0 0 12px;font-size:13px;line-height:1.5;font-weight:600"><span style="background-color:#dceee9;color:#162c29;padding:4px 9px;border-radius:3px">${copy.status}</span></p>
<h1 class="headline" style="margin:0;font-size:34px;line-height:1.3;font-weight:600">${copy.heading}</h1>
</td></tr>
<tr><td class="inset" style="padding:20px 40px 28px;font-size:16px;line-height:1.75">
${copy.story.map(paragraph => `<p style="margin:0 0 16px">${paragraph}</p>`).join("\n")}
<p style="margin:0 0 20px">${copy.next}</p>
<p style="margin:0 0 24px;font-size:14px;font-weight:700">KIKORA STUDIO</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="center" bgcolor="#dfe8ec" style="${pearl};border:1px solid #bdc7d0;border-radius:4px">
<a class="pearl" href="${about}" style="${link};display:block;font-size:16px;line-height:24px;padding:14px 16px">${copy.action} &nbsp; &rarr;</a>
</td></tr></table>
</td></tr>
<tr><td class="inset" style="padding:0 40px 24px">
<a href="${artist}" style="${link}"><img alt="${copy.heroAlt}" src="${absoluteUrl("/images/studio-letter-001.jpg")}" width="520" style="display:block;width:100%;max-width:520px;height:auto;border:0;background:#dfe8ec;color:#15191f;font:14px/1.8 Arial,sans-serif"></a>
<p style="margin:10px 0 0;font-size:13px;line-height:1.6">Artist 001 &nbsp;/&nbsp; ${copy.credit}</p>
</td></tr>
<tr><td class="notes inset" style="border-top:1px solid #d7d9dc;padding:22px 40px 28px;color:#555963;font-size:13px;line-height:1.8">
<p style="margin:0 0 6px">${copy.unsubscribe}</p>
<a href="mailto:${address}?subject=UNSUBSCRIBE" style="color:#505560;text-decoration:underline">${copy.stop}</a>
&nbsp; / &nbsp; <a href="mailto:${address}" style="color:#505560;text-decoration:none">${address}</a>
</td></tr>
</table></td></tr></table></body></html>`;
}
