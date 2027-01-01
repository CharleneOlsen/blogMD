import { getCollection } from "astro:content";
import getUniqueTags from "./getUniqueTags";
import { slugifyStr } from "./slugify";

const getTagPageSlug = async (tagName: string) => {
  const slug = slugifyStr(tagName);
  const tags = getUniqueTags(await getCollection("blog"));
  return tags.find(({ tag }) => tag === slug)?.tag;
};

export default getTagPageSlug;
