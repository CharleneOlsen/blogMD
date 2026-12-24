import { getCollection, type CollectionEntry } from "astro:content";

export type Artwork = CollectionEntry<"gallery">;

export const artworkSlug = (art: Artwork) =>
  art.id.split("/").pop()!.replace(/\.md$/, "");

/** All published artworks, newest first. */
const getGallery = async (): Promise<Artwork[]> => {
  const all = await getCollection("gallery", ({ data }) => !data.draft);
  return all.sort(
    (a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime()
  );
};

/** Pieces for the home-page picture column: featured ones first, then the newest. */
export const getCollageArtworks = async (count = 12): Promise<Artwork[]> => {
  const all = await getGallery();
  const featured = all.filter(a => a.data.featured);
  const rest = all.filter(a => !a.data.featured);
  return [...featured, ...rest].slice(0, count);
};

export default getGallery;
