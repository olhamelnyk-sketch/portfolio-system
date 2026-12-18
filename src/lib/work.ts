import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import keystaticConfig from "../../keystatic.config";

/** Обкладинка: адреса, підпис і крихітне розмите превʼю (`blurDataURL`), яке видно, доки вантажиться справжня картинка. */
export type CoverImage = { src: string; alt: string; blurDataURL?: string };

/** Групи на сторінці /work за порядком показу. Назви й підписи груп; значення збігаються з полем `group` у CMS. */
export const WORK_GROUPS = [
  { value: "selected", title: "Selected work", description: "Case studies with the most depth: process, decisions and final UI." },
  { value: "concept", title: "Concept projects", description: "Self-initiated redesigns that explore how a product could work better." },
  { value: "early", title: "Early explorations", description: "Earlier projects that show the foundations of my approach." },
] as const;

export type WorkGroup = (typeof WORK_GROUPS)[number]["value"];

export type WorkPreview = {
  title: string;
  meta: string;
  metaEnd?: string;
  description: string;
  image?: CoverImage;
  /** Адреса сторінки кейсу; у запасних карток її немає. */
  href?: string;
  group: WorkGroup;
};

export type WorkCase = {
  title: string;
  description: string;
  meta: string;
  metaEnd?: string;
  role: string;
  tools: string[];
  year: number;
  image?: CoverImage;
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

/** Крихітне розмите превʼю обкладинки з public/ (24px, JPEG) як data-URL. Не вдалося прочитати файл — без превʼю. */
async function coverOf(src: string, alt: string): Promise<CoverImage> {
  try {
    const file = await readFile(path.join(process.cwd(), "public", src));
    const tiny = await sharp(file).resize(24).jpeg({ quality: 60 }).toBuffer();
    return { src, alt, blurDataURL: `data:image/jpeg;base64,${tiny.toString("base64")}` };
  } catch {
    return { src, alt };
  }
}

const reader = () => createReader(process.cwd(), keystaticConfig);

/** Опубліковані (не чернетки) кейси за полем order. */
async function readPublished() {
  const entries = await reader().collections.work.all();
  return entries.filter(({ entry }) => !entry.draft).sort((a, b) => a.entry.order! - b.entry.order!);
}

async function toPreview({ slug, entry: e }: Awaited<ReturnType<typeof readPublished>>[number]): Promise<WorkPreview> {
  return {
    href: `/work/${slug}`,
    group: e.group,
    title: e.title,
    meta: e.cardLabel || labelOf(schema.category.options, e.category),
    metaEnd: e.teamLabel || labelOf(schema.projectType.options, e.projectType),
    description: e.shortDescription,
    image: e.coverImage ? await coverOf(e.coverImage, e.title) : undefined,
  };
}

/** Кейси для «Selected Work»: не чернетки, з прапорцем «Show on the home page». Лише для сервера. */
export async function getFeaturedWork(): Promise<WorkPreview[]> {
  "use cache";
  cacheWork();

  return Promise.all((await readPublished()).filter(({ entry }) => entry.featured).map(toPreview));
}

/** Опубліковані кейси для сторінки /work, згруповані за `WORK_GROUPS` (порожні групи пропущені; усередині групи за `order`). */
export async function getAllWork() {
  "use cache";
  cacheWork();

  const projects = await Promise.all((await readPublished()).map(toPreview));
  return WORK_GROUPS.map((g) => ({ ...g, projects: projects.filter((p) => p.group === g.value) })).filter(
    (g) => g.projects.length > 0,
  );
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
    image: e.coverImage ? await coverOf(e.coverImage, e.title) : undefined,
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
