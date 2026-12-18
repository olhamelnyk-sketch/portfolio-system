import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import React, { ViewTransition } from "react";
import { CaseStudy } from "@/components/CaseStudy";
import { getCase, getPublishedSlugs } from "@/lib/work";

// Сторінка кейсу статична; для нового slug Next.js може чекати на неї цілком, без проміжної оболонки.
export const instant = false;

// Cache Components не дозволяє порожній список, тому без кейсів віддаємо заглушку (вона веде на 404).
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return (slugs.length > 0 ? slugs : ["__placeholder__"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const work = await getCase((await params).slug);
  if (!work) return {};

  const { title, description, image } = work.seo;
  return {
    title,
    description,
    openGraph: { title, description, images: image ? [image] : undefined },
  };
}

function CaseImage({ src, alt = "", title }: { src: string; alt?: string; title?: string }) {
  return (
    <Image src={src} alt={alt} title={title} width={0} height={0} sizes="(max-width: 728px) 100vw, 728px" />
  );
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const work = await getCase(slug);
  if (!work) notFound();

  const { body, ...props } = work;

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main className="flex-1">
        <CaseStudy slug={slug} {...props}>{Markdoc.renderers.react(body, React, { components: { CaseImage } })}</CaseStudy>
      </main>
    </ViewTransition>
  );
}
