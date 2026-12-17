import Image from "next/image";
import Link from "next/link";

type WorkCardProps = {
  title: string;
  /** Мета-рядок над назвою (accent, UPPERCASE): напр. «Product design · 2024». */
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
 * Картка роботи в тонкій рамці з полями: обкладинка (562 / 340) всередині рамки, мета-рядок,
 * назва, опис. Прямі кути (`rounded-card`), кольори тільки з токенів.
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

  const classes = [
    "relative flex flex-col rounded-card border border-line bg-surface p-3",
    href && "group transition-colors hover:border-accent",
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
            className="object-cover"
          />
        )}
      </div>

      <div className="px-1 pt-4 pb-1 min-[641px]:px-3 min-[641px]:pt-6 min-[641px]:pb-3">
        <p className="flex flex-wrap justify-between gap-x-4 font-body text-small font-normal uppercase leading-label text-accent">
          <span>{meta}</span>
          {metaEnd && <span>{metaEnd}</span>}
        </p>
        <h3 className="mt-2 font-display text-about-lead font-medium leading-text tracking-tight text-text transition-colors group-hover:text-accent">
          {heading}
        </h3>
        <p className="mt-2 font-body text-body font-normal leading-text text-text-body">
          {description}
        </p>
      </div>
    </article>
  );
}
