import { ReleaseSignup } from "@/components/ReleaseSignup";
import { BrandStory } from "@/components/BrandStory";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/locale-server";
import { homeCopy } from "@/lib/home-copy";
import { searchAppearanceCopy } from "@/lib/search-appearance";

export async function generateMetadata() { const copy = searchAppearanceCopy[await getLocale()]; return pageMetadata({ title: copy.title, description: copy.description, path: "/" }); }

export default async function CollectionPage() {
  const copy = homeCopy[await getLocale()];
  return <main className="kagura-collection-page">
    <BrandStory />
    <section id="newsletter" className="kagura-newsletter" aria-labelledby="newsletter-title">
      <div><p className="kagura-label">{copy.label}</p><h2 id="newsletter-title">{copy.newsletter}</h2><p>{copy.updates}</p></div>
      <ReleaseSignup className="kagura-release-button" />
    </section>
  </main>;
}
