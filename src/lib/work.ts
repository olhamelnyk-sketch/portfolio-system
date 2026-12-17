import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../keystatic.config";

export type WorkPreview = {
  title: string;
  meta: string;
  metaEnd?: string;
  description: string;
  image?: { src: string; alt: string };
  /** Адреса сторінки кейсу; у запасних карток її немає. */
  href?: string;
};

export type WorkCase = {
  title: string;
  description: string;
  meta: string;
  metaEnd?: string;
  role: string;
  tools: string[];
  year: number;
  image?: { src: string; alt: string };
  behanceUrl?: string;
  figmaUrl?: string;
  seo: { title: string; description: string; image?: string };
  /** Текст кейсу: дерево Markdoc у вигляді простих об’єктів. */
  body: RenderableTreeNode;
};

const { schema } = keystaticConfig.collections!.work;

const labelOf = (options: readonly { label: string; value: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

// У dev правки з адмінки видно після перезавантаження сторінки; на сайті кейси читаються під час збірки.
function cacheWork() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 3600 });
  else cacheLife("max");
}

const reader = () => createReader(process.cwd(), keystaticConfig);

/** Опубліковані (не чернетки) кейси за полем order. */
async function readPublished() {
  const entries = await reader().collections.work.all();
  return entries.filter(({ entry }) => !entry.draft).sort((a, b) => a.entry.order! - b.entry.order!);
}

function toPreview({ slug, entry: e }: Awaited<ReturnType<typeof readPublished>>[number]): WorkPreview {
  return {
    href: `/work/${slug}`,
    title: e.title,
    meta: e.cardLabel || labelOf(schema.category.options, e.category),
    metaEnd: e.teamLabel || labelOf(schema.projectType.options, e.projectType),
    description: e.shortDescription,
    image: e.coverImage ? { src: e.coverImage, alt: e.title } : undefined,
  };
}

/** Кейси для «Selected Work»: не чернетки, з прапорцем «Show on the home page». Лише для сервера. */
export async function getFeaturedWork(): Promise<WorkPreview[]> {
  "use cache";
  cacheWork();

  return (await readPublished()).filter(({ entry }) => entry.featured).map(toPreview);
}

/** Усі опубліковані кейси для сторінки /work. */
export async function getAllWork(): Promise<WorkPreview[]> {
  "use cache";
  cacheWork();

  return (await readPublished()).map(toPreview);
}

/** Slug усіх опублікованих (не чернеток) кейсів. */
export async function getPublishedSlugs(): Promise<string[]> {
  "use cache";
  cacheWork();

  const entries = await reader().collections.work.all();
  return entries.filter(({ entry }) => !entry.draft).map(({ slug }) => slug);
}

/** Один кейс; `null`, якщо його немає або це чернетка. */
export async function getCase(slug: string): Promise<WorkCase | null> {
  "use cache";
  cacheWork();

  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const e = await reader().collections.work.read(slug, { resolveLinkedFiles: true });
  if (!e || e.draft) return null;

  const tree = Markdoc.transform(e.body.node, {
    nodes: { image: { ...Markdoc.nodes.image, render: "CaseImage" } },
  });

  return {
    title: e.title,
    description: e.shortDescription,
    meta: e.cardLabel || labelOf(schema.category.options, e.category),
    metaEnd: e.teamLabel || labelOf(schema.projectType.options, e.projectType),
    role: e.role,
    tools: e.tools.map((tool) => labelOf(schema.tools.options, tool)),
    year: e.year!,
    image: e.coverImage ? { src: e.coverImage, alt: e.title } : undefined,
    behanceUrl: e.behanceUrl ?? undefined,
    figmaUrl: e.figmaUrl ?? undefined,
    seo: {
      title: e.seoTitle,
      description: e.seoDescription,
      image: e.ogImage ?? e.coverImage ?? undefined,
    },
    body: JSON.parse(JSON.stringify(tree)),
  };
}
