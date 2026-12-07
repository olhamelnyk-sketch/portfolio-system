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
    <div className="flex items-center gap-24">
      <a
        href={`mailto:${email}`}
        className="font-body text-email font-normal leading-[1.4] tracking-tight text-text underline decoration-[1.5px] underline-offset-4 transition-colors hover:text-accent"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy email address"
        className="inline-flex h-[40px] w-[38px] shrink-0 cursor-pointer items-center justify-center rounded-card border-[1.5px] border-text text-text transition-colors hover:border-accent hover:bg-accent/10 hover:text-accent"
      >
        <Icon name={copied ? "check" : "copy"} size={16} strokeWidth={1.875} />
      </button>
      <span className="sr-only" role="status">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
