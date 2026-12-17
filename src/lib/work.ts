import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../keystatic.config";

export type WorkPreview = {
  title: string;
  meta: string;
  metaEnd?: string;
  description: string;
  image?: { src: string; alt: string };
};

const { schema } = keystaticConfig.collections!.work;

const labelOf = (options: readonly { label: string; value: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

/** Кейси для «Selected Work»: не чернетки, з прапорцем «Show on the home page», за полем order. Лише для сервера. */
export async function getFeaturedWork(): Promise<WorkPreview[]> {
  "use cache";
  // У dev правки з адмінки видно після перезавантаження сторінки; на сайті кейси читаються під час збірки.
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 3600 });
  else cacheLife("max");

  const entries = await createReader(process.cwd(), keystaticConfig).collections.work.all();

  return entries
    .map(({ entry }) => entry)
    .filter((e) => !e.draft && e.featured)
    .sort((a, b) => a.order! - b.order!)
    .map((e) => ({
      title: e.title,
      meta: e.cardLabel || labelOf(schema.category.options, e.category),
      metaEnd: e.teamLabel || labelOf(schema.projectType.options, e.projectType),
      description: e.shortDescription,
      image: e.coverImage ? { src: e.coverImage, alt: e.title } : undefined,
    }));
}
