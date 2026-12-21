import { CoreGlassExperience } from "@/components/CoreGlassExperience";
import { getLocale } from "@/lib/locale-server";
import { pageMetadata } from "@/lib/metadata";
import { productCopy } from "@/lib/product-copy";

export async function generateMetadata() {
  const concept = productCopy[await getLocale()].concepts.core;
  return pageMetadata({ title: concept.title, description: concept.story, path: "/explore/glass/core" });
}

export default function CorePage() {
  return <CoreGlassExperience />;
}
