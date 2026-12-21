import { GlassCollectionsHub } from "@/components/GlassCollectionsHub";
import { glassCollectionCopy } from "@/lib/glass-collection-copy";
import { getLocale } from "@/lib/locale-server";
import { pageMetadata } from "@/lib/metadata";
import { productCopy } from "@/lib/product-copy";

export async function generateMetadata() {
  const locale = await getLocale();
  return pageMetadata({
    title: productCopy[locale].categories.glass,
    description: glassCollectionCopy[locale].hubDescription,
    path: "/explore/glass",
  });
}

export default function GlassPage() {
  return <main className="kagura-collection-page"><GlassCollectionsHub /></main>;
}
