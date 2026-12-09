import Image from "next/image";
import portrait from "../assets/portrait.jpg";
import { Icon } from "./Icon";
import { Section } from "./Section";

/**
 * Кнопка завантаження CV: «CV» й іконка, вигляд як у кнопки копіювання; підказка «download» над нею.
 * `className` задає, коли кнопку видно (на сторінці вона стоїть у двох місцях, одне з них завжди сховане).
 */
function DownloadCv({ className }: { className: string }) {
  return (
    <span className={`group relative shrink-0 ${className}`}>
      <a
        href="/cv.pdf"
        download
        aria-label="Download CV"
        className="inline-flex h-[40px] items-center justify-center gap-2 rounded-card border border-text px-3 font-body text-button font-light leading-text text-text transition-colors hover:border-accent hover:bg-accent-tint hover:text-accent"
      >
        CV <Icon name="download" size={16} strokeWidth={1.25} />
      </a>
      {/* Підказка над кнопкою: при наведенні й фокусі (як у CopyEmail) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap bg-text px-3 py-2 font-body text-small leading-label text-bg opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      >
        download
      </span>
    </span>
  );
}

/**
 * About me (тизер на головній): чорно-біле фото (src/assets/portrait.jpg), лід і текст.
 * Від 641px фото завширшки 235px і заввишки з текст (обрізається знизу, обличчя лишається).
 * Кнопка CV (іконка завантаження, як кнопка копіювання в Contact): до 1280px у рядку мітки «about me»
 * по правому краю колонки, від 1280px (xl) поруч із заголовком, праворуч від тексту.
 * При наведенні й фокусі над нею підказка «download».
 */
export function AboutTeaser() {
  return (
    <Section id="about" label="about me" action={<DownloadCv className="inline-flex xl:hidden" />}>
      {/* Телефон: фото (пропорція aspect-portrait), потім текст. Від 641px: фото ліворуч на висоту тексту, текст праворуч. */}
      <div className="grid gap-x-20 gap-y-8 min-[641px]:grid-cols-[var(--size-portrait)_minmax(0,1fr)]">
        <div className="relative aspect-portrait w-full min-[641px]:aspect-auto">
          <Image
            src={portrait}
            alt="Portrait of Olha Melnyk"
            fill
            sizes="(max-width: 640px) 100vw, 282px"
            className="rounded-card bg-placeholder object-cover object-top"
          />
        </div>

        {/* Від 1280px: текст і кнопка CV в одному рядку, кнопка зверху (на рівні заголовка). */}
        <div className="xl:flex xl:items-start xl:gap-6">
          {/* Ширину блоку задає заголовок (w-fit, до 572px); абзаци не розширюють блок (w-0) і
              тягнуться на всю його ширину (min-w-full), тож правий край у них спільний із заголовком. */}
          <div className="flex w-fit max-w-(--measure-about) flex-col">
            <p className="font-display text-about-lead font-medium leading-text tracking-tight text-text">
              {/* «a background» не розривається (телефон); з lg «in architecture» з нового рядка. */}
              I’m a Junior UX/UI Designer with a{"\u00a0"}background{" "}
              <br className="hidden lg:block" />
              in architecture
            </p>
            <p className="mt-4 w-0 min-w-full font-body text-body font-normal leading-text text-text-body">
              My experience in architecture taught me to look beyond individual elements
              and understand how everything works together. I developed a structured
              approach to problem-solving, a strong sense of visual balance, and attention
              to detail.
            </p>
            <p className="mt-4 w-0 min-w-full font-body text-body font-normal leading-text text-text-body">
              Now, I bring these skills into digital design, focusing on creating intuitive
              experiences where functionality and visual clarity work hand in hand.
            </p>
          </div>
          <DownloadCv className="hidden xl:inline-flex" />
        </div>
      </div>
    </Section>
  );
}
