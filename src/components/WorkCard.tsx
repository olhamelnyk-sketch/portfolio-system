import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";

type WorkCardProps = {
  title: string;
  /** Мета-рядок унизу картки (accent, UPPERCASE): напр. «Product design · 2024». */
  meta: string;
  /** Правий край мета-рядка (напр. «Team of 3»); якщо не вміщається, переходить під meta. */
  metaEnd?: string;
  description: string;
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
export function WorkCard({ title, meta, metaEnd, description, href, image, className }: WorkCardProps) {
  const heading = href ? (
    <Link
      href={href}
      className="focus-visible:outline-none! after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
    >
      {title}
    </Link>
  ) : (
    title
  );

  const roll = "transition-[translate,opacity] duration-500 ease-out motion-reduce:transition-none";

  const classes = [
    "relative flex flex-col rounded-card border border-line bg-surface p-3",
    href && "group",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={classes}>
      <div className="relative aspect-cover w-full overflow-hidden rounded-card bg-placeholder">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 560px"
            className="object-cover transition-transform duration-1000 ease-out motion-safe:desktop-hover:group-hover:scale-105 motion-safe:desktop-hover:group-has-focus-visible:scale-105"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4 pb-1 min-[641px]:px-3 min-[641px]:pt-6 min-[641px]:pb-3">
        <h3 className="font-display text-about-lead font-medium leading-text tracking-tight text-text">
          {heading}
        </h3>
        <p className="mt-2 font-body text-body font-normal leading-text text-text-body">
          {description}
        </p>
        {/* На комп'ютері при наведенні мета їде вгору й зникає, а знизу виїжджає смуга «view case». */}
        <div className="mt-auto pt-4">
          <p
            className={`flex flex-wrap justify-between gap-x-4 font-body text-small font-normal uppercase leading-label text-accent ${roll} desktop-hover:group-hover:-translate-y-full desktop-hover:group-hover:opacity-0 desktop-hover:group-has-focus-visible:-translate-y-full desktop-hover:group-has-focus-visible:opacity-0`}
          >
            <span>{meta}</span>
            {metaEnd && <span>{metaEnd}</span>}
          </p>
        </div>
      </div>

      {href && (
        // Декоративна підказка: саме посилання — назва, воно накриває всю картку.
        // На телефоні й планшеті смуга видима завжди, на комп'ютері смуга виїжджає при наведенні.
        // Обрізання на окремому блоці, щоб не зрізати контур фокусу картки.
        <div aria-hidden="true" className="pointer-events-none -mx-3 mt-3 -mb-3 h-12 overflow-hidden desktop-hover:absolute desktop-hover:inset-x-0 desktop-hover:bottom-0 desktop-hover:m-0">
          {/* Тихий акцентний фон (`accent-tint`), як у смуг назв розділів. */}
          <span
            className={`flex h-full items-center justify-between bg-accent-tint px-4 font-body text-button font-bold leading-text text-text min-[641px]:px-6 ${roll} desktop-hover:translate-y-full desktop-hover:group-hover:translate-y-0 desktop-hover:group-has-focus-visible:translate-y-0`}
          >
            view case
            <Icon name="arrow-right" />
          </span>
        </div>
      )}
    </article>
  );
}
