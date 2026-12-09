import type { ReactNode } from "react";

type SectionProps = {
  /** Мітка секції (accent, UPPERCASE), напр. «selected work». */
  label: string;
  /** Дія праворуч від мітки (напр. «view all projects»). */
  action?: ReactNode;
  /** id для якірних посилань з меню. */
  id?: string;
  /** Лінія `line` внизу секції; вимкнути для останньої перед футером. */
  divider?: boolean;
  className?: string;
  /** Відступ між міткою й вмістом (за замовчуванням 32px, від 641px — 64px). */
  contentClassName?: string;
  /** Нижній відступ секції (за замовчуванням `--section-pad`); для останньої секції перед футером. */
  bottomClassName?: string;
  children: ReactNode;
};

/**
 * Секція: мітка + вміст. Вертикальний відступ `--section-pad`,
 * бічне поле `--gutter`, колонка до `--container-page`, внизу лінія `line`.
 */
export function Section({ label, id, action, divider = true, className, contentClassName, bottomClassName, children }: SectionProps) {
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
          "mx-auto max-w-page pt-section",
          bottomClassName ?? "pb-section",
          divider && "border-b border-line",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="flex items-center justify-between gap-6">
          <h2
            id={labelId}
            className="font-body text-section font-light uppercase leading-label text-accent"
          >
            {label}
          </h2>
          {action}
        </div>
        <div className={contentClassName ?? "mt-8 min-[641px]:mt-16"}>{children}</div>
      </div>
    </section>
  );
}
