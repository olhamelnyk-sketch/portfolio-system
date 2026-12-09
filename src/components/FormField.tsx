import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { Icon } from "./Icon";

type Common = {
  /** Підпис над полем (обов'язковий: без нього поле не має доступного імені). */
  label: string;
  /** Текст помилки. Якщо заданий, поле в стані помилки: межа й текст `danger`, іконка. */
  error?: string;
  /** Підказка під полем (напр. ліміт символів). Поки є помилка, замість неї показано помилку. */
  hint?: string;
  className?: string;
};

type InputFieldProps = Common & { multiline?: false } & Omit<ComponentPropsWithoutRef<"input">, "className">;
type TextareaFieldProps = Common & { multiline: true } & Omit<ComponentPropsWithoutRef<"textarea">, "className">;

export type FormFieldProps = InputFieldProps | TextareaFieldProps;

/**
 * Текстове поле з підписом над ним: однорядкове (`input`) або багаторядкове (`multiline`, `textarea`).
 * Підпис зв'язаний через `htmlFor`; помилка під полем — через `aria-describedby` і `aria-invalid`,
 * перед нею візуально прихований префікс «Помилка:». Без помилки `aria-describedby` веде на підказку.
 */
export function FormField(props: FormFieldProps) {
  const { label, error, hint, className, id, multiline, ...field } = props;
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  const fieldClass = [
    "w-full rounded-card border bg-surface px-6 py-3 font-body text-body leading-text text-text",
    // Фокус без другої рамки: межа стає 2px (1px border + 1px ring всередину), розмір поля не змінюється.
    "transition-colors focus:outline-none focus:ring-1 focus:ring-inset",
    "disabled:cursor-not-allowed disabled:opacity-50",
    multiline && "resize-y",
    error ? "border-danger focus:ring-danger" : "border-text-body hover:border-text focus:border-accent focus:ring-accent",
  ]
    .filter(Boolean)
    .join(" ");

  const a11y = {
    id: fieldId,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: fieldClass,
  } as const;

  return (
    <div className={["flex flex-col", className].filter(Boolean).join(" ")}>
      <label htmlFor={fieldId} className="mb-2 font-body text-small font-bold leading-label text-text">
        {label}
      </label>
      {multiline ? (
        <textarea rows={5} {...(field as Omit<TextareaFieldProps, keyof Common | "multiline">)} {...a11y} />
      ) : (
        <input {...(field as Omit<InputFieldProps, keyof Common | "multiline">)} {...a11y} />
      )}
      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-2 font-body text-small leading-loose text-danger">
          <span className="flex h-6 shrink-0 items-center">
            <Icon name="error" size={20} />
          </span>
          <span>
            <span className="sr-only" lang="uk">
              Помилка:{" "}
            </span>
            {error}
          </span>
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-2 font-body text-small leading-loose text-text-body">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
