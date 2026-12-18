import { ViewTransition, type ReactNode } from "react";
import { ArrowLink } from "./ArrowLink";
import { FadeImage } from "./FadeImage";
import { Reveal, RevealGroup } from "./Reveal";

/** Розмите превʼю замість сірого фону, доки вантажиться картинка (якщо воно є). */
export const blurBackground = (blurDataURL?: string) =>
  blurDataURL ? { backgroundImage: `url("${blurDataURL}")`, backgroundSize: "cover", backgroundPosition: "center" } : undefined;

/** `sizes` обкладинки кейсу; WorkCard за ним заздалегідь підвантажує велику версію, щоб при переході не було сірого фону. */
export const CASE_COVER_SIZES = "(max-width: 1440px) 100vw, 1200px";

export type CaseStudyProps = {
  /** slug кейсу: ім'я спільної обкладинки для переходу з картки. */
  slug?: string;
  title: string;
  description: string;
  /** Мета-рядок (accent, UPPERCASE), як на картці. */
  meta: string;
  metaEnd?: string;
  role: string;
  tools?: string[];
  year: number;
  image?: { src: string; alt: string; blurDataURL?: string };
  behanceUrl?: string;
  figmaUrl?: string;
  /** Текст кейсу. */
  children?: ReactNode;
};

/** Оформлення тексту з редактора: заголовки, абзаци, списки, посилання, цитати, код, таблиці. */
const prose = [
  "font-body text-body leading-text text-text-body",
  "[&_h1]:mt-8 [&_h2]:mt-8 [&_h3]:mt-6 [&_h4]:mt-6",
  "[&_:is(h1,h2,h3,h4,h5,h6)]:font-display [&_:is(h1,h2,h3,h4,h5,h6)]:font-medium [&_:is(h1,h2,h3,h4,h5,h6)]:text-text",
  "[&_:is(h1,h2)]:text-title [&_h3]:text-about-lead [&_:is(h4,h5,h6)]:text-lead",
  "[&_:is(p,ul,ol,blockquote,pre,table,hr)]:mt-4",
  "[&_ul]:list-disc [&_ol]:list-decimal [&_:is(ul,ol)]:pl-6 [&_li]:mt-2 [&_li>p]:mt-0",
  "[&_a]:underline [@media(hover:hover)_and_(min-width:1025px)]:[&_a:hover]:text-accent [&_a:active]:text-accent [&_strong]:font-bold",
  "[&_blockquote]:border-l [&_blockquote]:border-accent [&_blockquote]:pl-4",
  "[&_pre]:overflow-x-auto [&_pre]:border [&_pre]:border-line [&_pre]:bg-surface [&_pre]:p-4",
  "[&_table]:w-full [&_:is(th,td)]:border [&_:is(th,td)]:border-line [&_:is(th,td)]:p-2 [&_th]:text-left",
  "[&_hr]:border-line [&_img]:mt-8 [&_img]:h-auto [&_img]:w-full",
].join(" ");

/** Сторінка кейсу: назва, опис, обкладинка, роль / інструменти / рік, текст і зовнішні посилання. */
export function CaseStudy({
  slug,
  title,
  description,
  meta,
  metaEnd,
  role,
  tools = [],
  year,
  image,
  behanceUrl,
  figmaUrl,
  children,
}: CaseStudyProps) {
  const facts = [
    { label: "role", value: role },
    { label: "tools", value: tools.join(", ") },
    { label: "year", value: String(year) },
  ].filter((fact) => fact.value);

  return (
    <article className="px-gutter">
      <div className="mx-auto max-w-page pb-section pt-12 min-[641px]:pt-16">
        {/* Стрілка «back» і назва проєкту в одному рядку (шрифт як у міток розділів); команда під назвою на всіх екранах. */}
        <div className="enter [--enter-step:2] flex items-start gap-4">
          {/* Висота обгортки дорівнює одному рядку мітки, тож стрілка стоїть на рівні першого рядка. */}
          <div className="flex h-[1lh] shrink-0 items-center text-section leading-label">
            <ArrowLink back history iconOnly href="/work">
              back
            </ArrowLink>
          </div>
          <p className="font-body text-section font-light uppercase leading-label tracking-wider text-text">{meta}</p>
          {/* Від 641px тонка лінія від типу проєкту до правого краю колонки, як у назв розділів; на телефоні її немає. */}
          <div className="hidden h-[1lh] min-w-0 flex-1 items-center text-section leading-label min-[641px]:flex">
            <span aria-hidden="true" className="h-px w-full bg-line" />
          </div>
        </div>
        <h1 className="enter [--enter-step:3] mt-8 font-display text-contact font-bold text-text">{title}</h1>
        {metaEnd && <p className="enter [--enter-step:4] mt-2 font-body text-lead uppercase leading-label text-accent">{metaEnd}</p>}
        <p className="enter [--enter-step:5] mt-4 max-w-[728px] font-body text-body leading-text text-text-body">{description}</p>

        {image && (
          <div className="relative mt-8 aspect-cover w-full overflow-hidden rounded-card bg-placeholder" style={blurBackground(image.blurDataURL)}>
            <ViewTransition name={`work-cover-${slug ?? title}`} share="morph" default="none">
              <FadeImage src={image.src} alt={image.alt} fill priority sizes={CASE_COVER_SIZES} className="object-cover" />
            </ViewTransition>
          </div>
        )}

        <Reveal step={6}>
        <dl className="mt-8 grid grid-cols-[max-content_1fr] items-baseline gap-x-2 gap-y-2 border-b border-line pb-8 min-[641px]:flex min-[641px]:flex-wrap min-[641px]:gap-x-8">
          {facts.map((fact) => (
            <div key={fact.label} className="contents min-[641px]:flex min-[641px]:flex-wrap min-[641px]:items-baseline min-[641px]:gap-x-2">
              <dt className="font-body text-small uppercase text-accent after:content-[':']">{fact.label}</dt>
              <dd className="font-body text-body text-text">{fact.value}</dd>
            </div>
          ))}
        </dl>
        </Reveal>

        <div className="mx-auto max-w-[728px]">
          <RevealGroup className={prose}>{children}</RevealGroup>
          {(behanceUrl || figmaUrl) && (
            <Reveal className="mt-8 flex flex-wrap gap-6">
              {behanceUrl && <ArrowLink href={behanceUrl}>view on Behance</ArrowLink>}
              {figmaUrl && <ArrowLink href={figmaUrl}>open in Figma</ArrowLink>}
            </Reveal>
          )}
        </div>
      </div>
    </article>
  );
}
