import { BrainDrawing } from "./BrainDrawing";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { StatusBadge } from "./StatusBadge";

/**
 * Перший екран: місто + статус, заголовок з мозком, роль, опис і дві дії.
 * Мозок — лінія, що малюється при завантаженні (BrainDrawing), колір `text`.
 */
export function Hero() {
  return (
    <section
      aria-label="Intro"
      className="px-gutter"
    >
      <div className="mx-auto max-w-[1200px] border-b border-line pt-[40px] pb-section">
        <div className="flex flex-wrap items-center justify-between gap-x-24 gap-y-8">
          <p className="font-body text-[16px] uppercase leading-[1.5] text-text-body">
            Tallinn, Estonia
          </p>
          <StatusBadge />
        </div>

        <div className="mt-24 flex flex-col items-center gap-24 min-[861px]:mt-32 min-[641px]:flex-row min-[641px]:items-center min-[641px]:justify-between">
          <h1 className="self-stretch [word-spacing:0.03em] font-display text-display font-bold leading-[1.05] tracking-tight text-text min-[641px]:leading-[1.1]">
            From complex problems to{" "}
            <em className="font-accent font-normal text-accent">clear</em>{" "}
            <span className="whitespace-nowrap">digital experiences.</span>
          </h1>
          <BrainDrawing className="aspect-[332/284] w-[240px] shrink-0 text-text min-[641px]:w-[332px]" />
        </div>

        <div className="mt-32 flex flex-col gap-32 min-[861px]:mt-[80px] min-[861px]:flex-row min-[861px]:items-end min-[861px]:justify-between">
          <div className="max-w-[646px]">
            <p className="font-display text-title font-medium leading-[1.4] tracking-tight text-text">
              {/* Тиха плашка: акцент 8%; на десктопі край плашки на лінії сітки, на мобілці текст на лінії сітки, а плашка виступає на 8px. */}
              <span className="-ml-8 inline-block bg-accent/8 px-8 min-[641px]:ml-0">Junior UX/UI Designer</span>
            </p>
            <p className="mt-8 font-body text-body font-normal leading-[1.5] text-text-body">
              My approach combines UX thinking, visual design{" "}
              <br className="hidden min-[861px]:block" />
              and AI engineering to create clear, intuitive digital products.
            </p>
          </div>

          <div className="flex flex-col gap-[20px] min-[641px]:flex-row">
            <Button href="#work" fullWidth className="min-[641px]:w-auto">
              see work <Icon name="arrow-up-right" />
            </Button>
            <Button
              href="/cv.pdf"
              download
              variant="outline"
              fullWidth
              className="min-[641px]:w-auto"
            >
              CV <Icon name="download" size={16} strokeWidth={1.875} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
