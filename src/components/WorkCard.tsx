"use client";

import { getImageProps } from "next/image";
import { useState } from "react";
import { preload } from "react-dom";
import { CASE_COVER_SIZES } from "./CaseStudy";
import { FadeImage } from "./FadeImage";
import Link from "next/link";
import { Icon } from "./Icon";

type WorkCardProps = {
  title: string;
  /** Мета-рядок унизу картки (accent, UPPERCASE): напр. «Product design · 2024». */
  meta: string;
  /** Правий край мета-рядка (напр. «Team of 3»); якщо не вміщається, переходить під meta. */
  metaEnd?: string;
  description: string;
  /** Плашка в одному ряду з назвою (напр. «Study project»). */
  badge?: string;
  /** Якщо є — назва стає посиланням, а картка клікабельною. */
  href?: string;
  /** Обкладинка; без неї показується заглушка `placeholder`. */
  image?: { src: string; alt: string };
  className?: string;
};

/**
 * Картка роботи в тонкій рамці з полями: обкладинка (562 / 340) всередині рамки, назва,
 * опис і мета-рядок, притиснутий донизу. Прямі кути (`rounded-card`), кольори тільки з токенів.
 */
export function WorkCard({ title, meta, metaEnd, description, badge, href, image, className }: WorkCardProps) {
  // На телефоні й планшеті `:active` вмикається й під час скролу, тому колір натискання дає `click`: він буває лише від справжнього тапу.
  const [tapped, setTapped] = useState(false);
  const tap = () => {
    setTapped(true);
    setTimeout(() => setTapped(false), 400);
  };

  const heading = href ? (
    <Link
      href={href}
      onClick={tap}
      className="focus-visible:outline-none! after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
    >
      {title}
    </Link>
  ) : (
    title
  );

  // Велика обкладинка кейсу підвантажується у фоні вже зі сторінки з картками, тож після кліку вона є в кеші й сірого фону не видно.
  if (href && image) {
    const { props } = getImageProps({ src: image.src, alt: image.alt, fill: true, sizes: CASE_COVER_SIZES });
    preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes, fetchPriority: "low" });
  }

  const roll = "transition-[translate,opacity] duration-500 ease-out motion-reduce:transition-none";

  const classes = [
    "relative flex flex-col rounded-card border border-line bg-header-bg p-3 shadow-header transition-shadow duration-500 dark:bg-surface",
    href && "group hover:shadow-card-hover desktop-hover:has-focus-visible:shadow-card-hover",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes} data-tapped={tapped || undefined}>
      <div className={`relative aspect-cover w-full overflow-hidden rounded-card ${image ? "bg-bg" : "bg-placeholder"}`}>
        {image && (
          <FadeImage
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 560px"
            className="object-cover transition-transform duration-1000 ease-out motion-safe:desktop-hover:group-hover:scale-105 motion-safe:desktop-hover:group-has-focus-visible:scale-105"
          />
        )}
      </div>

      {/* Під фото: плашка на всю його ширину з типом проєкту ліворуч і командою праворуч; якщо не вміщаються, команда переходить під тип. */}
      <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-bg px-3 py-2 font-body text-small leading-label uppercase text-text">
        <span className="font-bold text-accent">{meta}</span>
        {metaEnd && <span className="font-normal">{metaEnd}</span>}
      </p>

      <div className="flex flex-1 flex-col px-1 pt-4 pb-1 min-[641px]:px-3 min-[641px]:pt-4 min-[641px]:pb-3 desktop-hover:pb-12">
        {/* Назва й плашка в один ряд; якщо не вміщаються, плашка переходить під назву. */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h3 className="font-display text-about-lead font-medium leading-text tracking-tight text-text transition-colors group-data-tapped:text-accent desktop-hover:group-active:text-accent">
            {heading}
          </h3>
          {badge && (
            <span className="font-body text-small font-normal leading-label uppercase text-text-body">
              {badge}
            </span>
          )}
        </div>
        {/* Розділювач між назвою та описом. */}
        <div aria-hidden="true" className="mt-3 h-px bg-line" />
        <p className="mt-3 font-body text-body font-normal leading-text text-text-body">
          {description}
        </p>
      </div>

      {href && (
        // Декоративна підказка: саме посилання — назва, воно накриває всю картку.
        // На телефоні й планшеті смуга видима завжди, на комп'ютері смуга виїжджає при наведенні.
        // Обрізання на окремому блоці, щоб не зрізати контур фокусу картки.
        <div aria-hidden="true" className="pointer-events-none -mx-3 mt-3 -mb-3 h-12 overflow-hidden desktop-hover:absolute desktop-hover:inset-x-0 desktop-hover:bottom-0 desktop-hover:m-0">
          {/* `accent-tint` з `text` в обох темах: той самий колір, що в плашки Junior. */}
          <span
            className={`flex h-full items-center justify-between bg-accent-tint px-4 font-body text-button font-bold leading-text text-text group-data-tapped:text-accent desktop-hover:group-active:text-accent min-[641px]:px-6 ${roll} desktop-hover:translate-y-full desktop-hover:group-hover:translate-y-0 desktop-hover:group-has-focus-visible:translate-y-0`}
          >
            view project
            <Icon name="arrow-right" />
          </span>
        </div>
      )}
    </article>
  );
}
