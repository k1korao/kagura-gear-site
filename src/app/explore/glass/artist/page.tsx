import { ArtistGlassExperience } from "@/components/ArtistGlassExperience";
import { artistEditions, defaultArtistIndex, featuredArtist } from "@/lib/artist-editions";
import { productCopy } from "@/lib/product-copy";
import { pageMetadata } from "@/lib/metadata";
import { getLocale } from "@/lib/locale-server";

export async function generateMetadata() {
  const locale = await getLocale();
  const concept = productCopy[locale].concepts.artist;
  return pageMetadata({
    title: concept.title,
    description: concept.story,
    image: {
      url: featuredArtist.original, width: featuredArtist.width, height: featuredArtist.height,
      alt: `Artist 001 / ${featuredArtist.artist} / ${featuredArtist[locale].note}`,
    },
    path: "/explore/glass/artist",
  });
}

type PageProps = {
  searchParams: Promise<{ art?: string | string[]; view?: string | string[] }>;
};

export default async function ArtistPage({ searchParams }: PageProps) {
  const { art, view } = await searchParams;
  const selected = artistEditions.findIndex(edition => edition.id === art);
  const index = selected < 0 ? defaultArtistIndex : selected;
  return <ArtistGlassExperience initialEdition={index} startInspect={view === "inspect" && "image" in artistEditions[index]} />;
}
