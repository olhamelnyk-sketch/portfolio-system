import Markdoc from "@markdoc/markdoc";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import React, { ViewTransition } from "react";
import { ArrowLink } from "@/components/ArrowLink";
import { Button } from "@/components/Button";
import { CaseStudy } from "@/components/CaseStudy";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { WorkCard } from "@/components/WorkCard";
import { getCase, getMoreWork, getPublishedSlugs } from "@/lib/work";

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
  const more = await getMoreWork(slug);

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main className="flex-1">
        <CaseStudy {...props}>{Markdoc.renderers.react(body, React, { components: { CaseImage } })}</CaseStudy>
        {more.length > 0 && (
          // Верхній відступ нульовий: під кейсом уже є `pb-section`.
          <Section id="more-work" label="more work" topClassName="pt-0" revealContent={false}>
            <div className="grid gap-8 min-[641px]:grid-cols-2 lg:grid-cols-3">
              {more.map((p, i) => (
                <Reveal key={p.href} step={i} className="flex">
                  <WorkCard {...p} className="flex-1" />
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 flex justify-end">
              <ArrowLink href="/work">view all work</ArrowLink>
            </Reveal>
          </Section>
        )}
        {/* Запрошення написати: тонка лінія по колонці, під нею один рядок і кнопка по центру. */}
        <div className="px-gutter">
          <Reveal className="mx-auto flex max-w-page flex-col items-center gap-6 border-t border-line pb-section pt-12 text-center">
            <p className="font-display text-about-lead font-medium leading-text tracking-tight text-text">
              Looking for a junior UX/UI designer?
            </p>
            <Button href="/#contact" section="contact">
              contact me
            </Button>
          </Reveal>
        </div>
      </main>
    </ViewTransition>
  );
}
