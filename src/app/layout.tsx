import type { Metadata } from "next";
import { cookies } from "next/headers";
import "@fontsource-variable/manrope";
import "@fontsource-variable/noto-sans-sc";
import "./globals.css";
import "./theme.css";
import { ReleaseSignupProvider } from "@/components/ReleaseSignup";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SiteEffects } from "@/components/SiteEffects";
import { CategoryTransition } from "@/components/CategoryTransition";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { getLocale } from "@/lib/locale-server";
import { themeCookie } from "@/lib/theme";
import { htmlLanguages } from "@/lib/locale";
import { LocaleProvider } from "@/components/LocaleProvider";
import { searchAppearanceCopy } from "@/lib/search-appearance";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { description, imageAlt } = searchAppearanceCopy[locale];
  return {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.slogan}`,
    template: `%s | ${siteConfig.name}`,
  },
  description,
  applicationName: siteConfig.name,
  other: { google: "notranslate" },
  creator: siteConfig.name,
  publisher: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: {
    canonical: absoluteUrl(),
  },
  icons: {
    icon: [
      { url: "/brand/kikora-kunai-icon.png", type: "image/png", sizes: "512x512" },
      { url: "/brand/kikora-kunai.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64 128x128 256x256" },
      { url: "/brand/kikora-kunai-icon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    shortcut: "/brand/kikora-kunai.ico",
    apple: [{ url: "/brand/kikora-kunai-apple.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: {en:"en_US",ja:"ja_JP",zh:"zh_CN"}[locale],
    title: `${siteConfig.name} | ${siteConfig.slogan}`,
    description,
    url: absoluteUrl(),
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: siteConfig.ogImageWidth,
        height: siteConfig.ogImageHeight,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.slogan}`,
    description,
    images: [siteConfig.ogImage],
  },
};
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const theme = (await cookies()).get(themeCookie)?.value === "light" ? "light" : "dark";
  return (
    <html lang={htmlLanguages[locale]} translate="no" data-theme={theme}>
      <body>
        <LocaleProvider locale={locale}>
          <ReleaseSignupProvider>
            <CategoryTransition>
              <SiteEffects />
              <Navbar initialTheme={theme} />
              {children}
              <Footer />
            </CategoryTransition>
          </ReleaseSignupProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
