import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Icon } from "./Icon";

export type FormFieldProps = {
  /** Підпис над полем (обов'язковий: без нього поле не має доступного імені). */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки: межа й текст `danger`, іконка. */
  error?: string;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"input">, "className">;

/**
 * Текстове поле з підписом над ним. Підпис зв'язаний через `htmlFor`,
 * помилка під полем зв'язана через `aria-describedby` і `aria-invalid`.
 */
export function FormField({ label, error, className, id, disabled, ...input }: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;

  return (
    <div className={["flex flex-col", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className="mb-2 font-body text-small font-bold leading-label text-text">
        {label}
      </label>
      <input
        id={fieldId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={[
          "w-full rounded-control border bg-surface px-6 py-3 font-body text-body leading-text text-text",
          "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error ? "border-danger" : "border-text-body hover:border-text",
        ].join(" ")}
        {...input}
      />
      {error && (
        <p id={errorId} className="mt-2 flex items-start gap-2 font-body text-small leading-loose text-danger">
          <span className="flex h-6 shrink-0 items-center">
            <Icon name="error" size={20} />
          </span>
          {error}
        </p>
      )}
    </div>
  );
}
