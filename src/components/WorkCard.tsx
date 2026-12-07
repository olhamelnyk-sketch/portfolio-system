import Image from "next/image";
import Link from "next/link";

type WorkCardProps = {
  title: string;
  /** Мета-рядок (accent, UPPERCASE): напр. «Product design · 2024». */
  meta: string;
  /** Правий край мета-рядка (напр. «Team of 3»); на вузьких екранах переходить під meta. */
  metaEnd?: string;
  description: string;
  /** Якщо є — назва стає посиланням, а картка клікабельною. */
  href?: string;
  /** Обкладинка; без неї показується заглушка `placeholder`. */
  image?: { src: string; alt: string };
  className?: string;
};

/**
 * Картка роботи: назва, обкладинка (562 / 340), мета-рядок, опис.
 * Прямі кути (`rounded-card`), кольори тільки з токенів.
 */
export function WorkCard({ title, meta, metaEnd, description, href, image, className }: WorkCardProps) {
  const heading = href ? (
    <Link
      href={href}
      className="transition-colors hover:text-accent after:absolute after:inset-0 after:content-['']"
    >
      {title}
    </Link>
  ) : (
    title
  );

  return (
    <article className={["relative flex flex-col", className].filter(Boolean).join(" ")}>
      <h3 className="font-display text-about-lead font-semibold leading-[1.4] tracking-tight text-text">
        {heading}
      </h3>

      <div className="relative mt-[5px] aspect-[562/340] w-full overflow-hidden rounded-card bg-placeholder">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 562px"
            className="object-cover"
          />
        )}
      </div>

      <p className="mt-[26px] flex flex-col gap-x-24 font-body text-lead font-normal uppercase leading-[1.2] text-accent min-[861px]:flex-row min-[861px]:justify-between">
        <span>{meta}</span>
        {metaEnd && <span>{metaEnd}</span>}
      </p>
      <p className="mt-[6px] font-body text-body font-normal leading-[1.4] text-text-muted">
        {description}
      </p>
    </article>
  );
}
