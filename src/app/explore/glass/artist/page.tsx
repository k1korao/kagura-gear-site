import { ArtistGlassExperience } from "@/components/ArtistGlassExperience";
import { connection } from "next/server";
import { featuredArtist } from "@/lib/artist-editions";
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

export default async function ArtistPage() {
  await connection();
  return <ArtistGlassExperience />;
}
