import type { ReactNode } from "react";

type SectionProps = {
  /** Мітка секції (Jura 300, UPPERCASE, `text`, в один рядок) з коротким акцентним рядком перед текстом, напр. «selected work». */
  label: string;
  /** Рівень заголовка мітки: `h1`, коли секція є головним змістом сторінки. */
  headingAs?: "h1" | "h2";
  /** Короткий акцентний рядок перед текстом мітки (за замовчуванням є; на `/work` вимкнено, бо там стоїть стрілка). */
  marker?: boolean;
  /** Перед міткою в одному рядку з нею (напр. стрілка «back»). */
  before?: ReactNode;
  /** Дія праворуч від мітки (напр. «view all projects»). */
  action?: ReactNode;
  /** id для якірних посилань з меню. */
  id?: string;
  /** Лінія `line` внизу секції; вимкнути для останньої перед футером. */
  divider?: boolean;
  className?: string;
  /** Відступ між міткою й вмістом (за замовчуванням 32px, від 641px — 64px). */
  contentClassName?: string;
  /** Верхній відступ секції (за замовчуванням `--section-pad`); менший, коли над міткою стоїть «back». */
  topClassName?: string;
  /** Нижній відступ секції (за замовчуванням `--section-pad`); для останньої секції перед футером. */
  bottomClassName?: string;
  children: ReactNode;
};

/**
 * Секція: мітка + вміст. Вертикальний відступ `--section-pad`,
 * бічне поле `--gutter`, колонка до `--container-page`, внизу лінія `line`.
 */
export function Section({ label, headingAs: Heading = "h2", id, marker = true, before, action, divider = true, className, contentClassName, topClassName, bottomClassName, children }: SectionProps) {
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
          divider && "border-b border-line",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            {before}
            <Heading
              id={labelId}
              className={[
                "inline-flex items-center gap-4 whitespace-nowrap font-body text-section font-light uppercase leading-label tracking-wider text-text",
                marker && "before:h-0.5 before:w-8 before:bg-accent before:content-['']",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {label}
            </Heading>
          </div>
          {action}
        </div>
        <div className={contentClassName ?? "mt-8 min-[641px]:mt-16"}>{children}</div>
      </div>
    </section>
  );
}
