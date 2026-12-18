"use client";

import Image, { type ImageProps } from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

type FadeImageProps = ImageProps & {
  /** Класи обгортки, що заповнює батька (за замовчуванням `absolute inset-0`). */
  wrapperClassName?: string;
};

/**
 * Картинка (`fill`), що плавно проявляється, коли завантажилась, замість різкого стрибка із сірого фону.
 * Якщо вона вже в кеші й готова при показі (наприклад, при переході з картки), з'являється одразу, без анімації,
 * щоб не псувати перехід обкладинки. Фон під нею (розмите превʼю або `placeholder`) задає батько.
 */
export function FadeImage({ className, wrapperClassName = "absolute inset-0", onLoad, ...props }: FadeImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"hidden" | "instant" | "fade">("hidden");

  useLayoutEffect(() => {
    const img = ref.current?.querySelector("img");
    if (img?.complete && img.naturalWidth > 0) setState("instant");
  }, []);

  const shown = state === "hidden" ? "opacity-0" : state === "fade" ? "opacity-100 transition-opacity duration-500 ease-out motion-reduce:transition-none" : "opacity-100";

  return (
    <div ref={ref} className={`${wrapperClassName} ${shown}`}>
      <Image
        {...props}
        alt={props.alt}
        className={className}
        onLoad={(event) => {
          setState((current) => (current === "hidden" ? "fade" : current));
          onLoad?.(event);
        }}
      />
    </div>
  );
}
