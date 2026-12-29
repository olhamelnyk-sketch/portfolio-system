import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  /** Мітка секції (Jura 300, UPPERCASE, `text`, в один рядок) з короткою сірою лінією перед текстом, напр. «selected work». */
  label: string;
  /** Рівень заголовка мітки: `h1`, коли секція є головним змістом сторінки. */
  headingAs?: "h1" | "h2";
  /** Коротка сіра лінія перед текстом мітки (за замовчуванням є; на `/work` вимкнено, бо там стоїть стрілка). */
  marker?: boolean;
  /** Мітку видно лише екранним читачам: рядка з лініями немає (на `/work` замість нього вкладки). */
  hideLabel?: boolean;
  /** Над рядком мітки, ліворуч (напр. посилання «back»). */
  above?: ReactNode;
  /** Перед міткою в одному рядку з нею (напр. стрілка «back»). */
  before?: ReactNode;
  /** Дія праворуч від мітки (напр. «view all work»). */
  action?: ReactNode;
  /** id для якірних посилань з меню. */
  id?: string;
  className?: string;
  /** Відступ між міткою й вмістом (за замовчуванням 32px, від 641px — 64px). */
  contentClassName?: string;
  /** Верхній відступ секції (за замовчуванням `--section-pad`); менший, коли над міткою стоїть «back». */
  topClassName?: string;
  /** Нижній відступ секції (за замовчуванням `--section-pad`); для останньої секції перед футером. */
  bottomClassName?: string;
  /** Вміст з'являється при скролі (за замовчуванням так); вимкни, коли елементи всередині з'являються самі (картки з чергою). */
  revealContent?: boolean;
  children: ReactNode;
};

/**
 * Секція: мітка + вміст. Вертикальний відступ `--section-pad`,
 * бічне поле `--gutter`, колонка до `--container-page`; у рядку мітки тонка лінія `line` до правого краю.
 */
export function Section({ label, headingAs: Heading = "h2", id, marker = true, hideLabel, above, before, action, className, contentClassName, topClassName, bottomClassName, revealContent = true, children }: SectionProps) {
  const labelId = id ? `${id}-label` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={labelId}
      className={[
        "px-gutter",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={[
          "mx-auto max-w-page",
          topClassName ?? "pt-section",
          bottomClassName ?? "pb-section",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {above && <Reveal className="mb-6">{above}</Reveal>}
        {hideLabel ? (
          <Heading id={labelId} className="sr-only">
            {label}
          </Heading>
        ) : (
          <Reveal className="flex items-center gap-4">
            {before}
            {/* Телефон: лінії з обох боків, мітка по центру (без стрілки «back»). */}
            {!before && <span aria-hidden="true" className="h-px min-w-0 flex-1 bg-line min-[641px]:hidden" />}
            <Heading
              id={labelId}
              className={[
                "inline-flex items-center gap-4 whitespace-nowrap font-body text-section font-light uppercase leading-label tracking-wider text-text",
                marker && "before:h-px before:w-8 before:bg-line before:content-[''] max-[640px]:before:hidden",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {label}
            </Heading>
            {/* Тонка лінія від мітки до правого краю колонки: замінює розділювачі між секціями. */}
            <span aria-hidden="true" className="h-px min-w-0 flex-1 bg-line" />
            {action}
          </Reveal>
        )}
        {revealContent ? (
          <Reveal step={1} className={contentClassName ?? "mt-8 min-[641px]:mt-16"}>
            {children}
          </Reveal>
        ) : (
          <div className={contentClassName ?? "mt-8 min-[641px]:mt-16"}>{children}</div>
        )}
      </div>
    </section>
  );
}
