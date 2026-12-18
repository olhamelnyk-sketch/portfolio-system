import { BrainDrawing } from "./BrainDrawing";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { StatusBadge } from "./StatusBadge";

/**
 * Перший екран: місто + статус, заголовок з мозком, роль, опис і дві дії.
 * Мозок — лінія, що малюється при завантаженні (BrainDrawing), колір `text`.
 * Решта блоків входить при завантаженні по черзі (клас `enter`, `--enter-step`: рядок міста 0, заголовок 1, роль з описом 3, кнопки 4).
 */
export function Hero() {
  return (
    <section
      aria-label="Intro"
      className="px-gutter"
    >
      <div className="mx-auto max-w-page pt-10 pb-section">
        <div className="enter flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="font-body text-small uppercase leading-loose text-text-body">
            Tallinn, Estonia
          </p>
          <StatusBadge />
        </div>

        <div className="mt-6 flex flex-col items-center gap-6 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <h1 className="enter [--enter-step:1] self-stretch [word-spacing:0.03em] font-display text-display font-bold leading-[1.05] tracking-tight text-text min-[641px]:leading-heading">
            From complex problems{" "}
            {/* На планшеті «to» тримається разом із «clear» і йде на другий рядок. */}
            <span className="min-[641px]:max-[1024px]:whitespace-nowrap">
              to <em className="font-accent font-normal text-accent">clear</em>
            </span>{" "}
            <span className="whitespace-nowrap">digital experiences.</span>
          </h1>
          <BrainDrawing className="aspect-brain w-[240px] shrink-0 text-text lg:w-(--size-brain)" />
        </div>

        <div className="mt-8 flex flex-col gap-8 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="enter [--enter-step:3] max-w-(--measure-hero)">
            <p className="font-display text-title font-medium leading-text tracking-tight text-text">
              {/* Тиха плашка: акцент 12%; край плашки на лінії сітки, відступ тексту 8px. */}
              <span className="inline-block bg-accent-tint px-2">Junior UX/UI Designer</span>
            </p>
            <p className="mt-2 font-body text-body font-normal leading-loose text-text-body">
              My approach combines UX thinking, visual design{" "}
              <br className="hidden min-[560px]:block lg:hidden xl:block" />
              and AI engineering to create clear, intuitive digital products.
            </p>
          </div>

          <div className="enter [--enter-step:4] flex shrink-0 flex-col gap-5 min-[641px]:flex-row">
            <Button href="/work" fullWidth className="max-[1024px]:dark:bg-accent max-[1024px]:dark:text-on-accent min-[641px]:w-auto">
              see work <Icon name="arrow-up-right" slide="up-right" />
            </Button>
            <Button
              href="/#contact"
              section="contact"
              variant="outline"
              fullWidth
              className="min-[641px]:w-auto"
            >
              contact me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
