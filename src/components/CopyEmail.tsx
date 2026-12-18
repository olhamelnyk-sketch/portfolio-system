"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/** Адреса пошти (підкреслена, mailto) і кнопка копіювання в буфер обміну. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* буфер недоступний — адреса лишається доступною як посилання */
    }
  }

  return (
    <div className="flex items-center gap-6">
      <a
        href={`mailto:${email}`}
        className="font-body text-email font-normal leading-text tracking-tight text-text underline decoration-1 underline-offset-4 transition-colors hover:text-accent active:text-accent"
      >
        {email}
      </a>
      <span className="group relative inline-flex shrink-0">
        <button
          type="button"
          onClick={copy}
          aria-label="Copy email address"
          className="inline-flex h-[40px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-card border border-text text-text transition-colors hover:border-accent hover:bg-accent-tint hover:text-accent active:border-accent active:bg-accent-tint active:text-accent"
        >
          <Icon name={copied ? "check" : "copy"} size={16} strokeWidth={1.1} />
        </button>
        {/* Підказка над кнопкою: при наведенні й фокусі, після копіювання лишається 2 с */}
        <span
          aria-hidden="true"
          className={[
            "pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap bg-text px-3 py-2",
            "font-body text-small leading-label text-bg transition-opacity",
            copied ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
          ].join(" ")}
        >
          {copied ? "copied" : "copy"}
        </span>
      </span>
      <span className="sr-only" role="status">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
