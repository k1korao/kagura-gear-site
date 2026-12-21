import { isLocale, htmlLanguages } from "@/lib/locale";
import { renderStudioLetter } from "@/lib/welcome-email";

// Return just the letter, without the site's language cookie or storefront chrome.
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });

  return new Response(renderStudioLetter(locale, "web"), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Language": htmlLanguages[locale],
      "X-Robots-Tag": "noindex",
      "Cache-Control": "public, max-age=60, s-maxage=300",
    },
  });
}
