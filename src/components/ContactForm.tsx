"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { submitContact } from "@/app/actions";
import {
  CONTACT_TEXT as T,
  FIELD_ORDER,
  INITIAL_STATE,
  TRAP_FIELD,
  readValues,
  validateContact,
} from "@/lib/contact";
import type { ContactErrors, ContactField, ContactState } from "@/lib/contact";
import { Button } from "./Button";
import { FormField } from "./FormField";
import { Icon } from "./Icon";

/** Кружечок (`line`) і галочка (`success`), що малюються по черзі (анімація в globals.css). */
function SuccessMark() {
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <circle className="success-mark-circle stroke-line" cx="14" cy="14" r="12.5" pathLength={1} />
      <path className="success-mark-check stroke-success" d="M8.5 14.5l3.8 3.8 7.2-8" pathLength={1} />
    </svg>
  );
}

const FIELD_ID: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
};

/** Фокус на перше за порядком полів поле з помилкою. */
function focusFirstInvalid(errors: ContactErrors) {
  const first = FIELD_ORDER.find((field) => errors[field]);
  if (first) document.getElementById(FIELD_ID[first])?.focus();
}

type ContactFormProps = { className?: string };

/**
 * Форма заявки в секції contact. Перевірки на кліку кнопки (не під час набору) і ті самі на сервері.
 * Помилки: текст і стан «помилка» біля кожного поля, без зведення над формою; фокус на першому полі з помилкою.
 * Успіх: форма зникає, текст з'являється в контейнері role="status", який є на сторінці завжди.
 * Збій надсилання листа: форма лишається з введеним, над нею повідомлення про збій (той самий контейнер).
 */
export function ContactForm({ className }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, INITIAL_STATE);
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);
  // Захист від повторного надсилання, поки відповідь сервера ще не прийшла.
  const sendingRef = useRef(false);

  const errors = clientErrors ?? state.errors;
  // «send another message»: ховаємо успіх і показуємо порожню форму (наступна відповідь сервера — новий state).
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const success = state.status === "success" && state !== dismissed;
  // Збій надсилання: поля в порядку, лист не пішов. Поки йде нове надсилання, повідомлення ховаємо.
  const failed = state.status === "failed" && !pending;

  // Відповідь сервера: знімаємо блокування; якщо є помилки, фокус на перше поле з помилкою.
  useEffect(() => {
    sendingRef.current = false;
    if (state.status === "error") focusFirstInvalid(state.errors);
  }, [state]);

  // Кнопка «send another message» зникає разом з успіхом, тож фокус переходить на перше поле.
  useEffect(() => {
    if (dismissed) document.getElementById(FIELD_ID.name)?.focus();
  }, [dismissed]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending || sendingRef.current) {
      event.preventDefault();
      return;
    }
    const found = validateContact(readValues(new FormData(event.currentTarget)));
    if (Object.keys(found).length > 0) {
      // Помилки в браузері: серверну функцію не викликаємо, введене лишається в полях.
      event.preventDefault();
      setClientErrors(found);
      focusFirstInvalid(found);
      return;
    }
    setClientErrors(null);
    sendingRef.current = true;
  }

  return (
    <div className={["max-w-[728px]", className].filter(Boolean).join(" ")}>
      <h3 className="font-display text-about-lead font-medium leading-text tracking-tight text-text">{T.title}</h3>
      <p className="mt-4 font-body text-body font-normal leading-text text-text-body">{T.lead}</p>

      {/* Контейнер є на сторінці завжди: текст успіху чи збою підставляється після надсилання. */}
      <div role="status" className="font-body text-body leading-text text-text">
        {success && (
          <div className="mt-8">
            <p className="flex items-center gap-3 font-bold text-success">
              <SuccessMark />
              {T.success.title}
            </p>
            <p className="mt-2 text-text-body">{T.success.text}</p>
          </div>
        )}
        {failed && (
          <div className="mt-8 border border-danger p-6">
            <p className="font-bold">{T.failure.title}</p>
            <p className="mt-2 text-text-body">{T.failure.text}</p>
          </div>
        )}
      </div>

      {success && (
        <Button onClick={() => setDismissed(state)} className="mt-6 w-full min-[641px]:w-auto">
          {T.sendAnother}
        </Button>
      )}

      {!success && (
        <>
          <form action={formAction} onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-6">
            <FormField
              id={FIELD_ID.name}
              name="name"
              label={T.labels.name}
              placeholder={T.placeholders.name}
              autoComplete="name"
              defaultValue={state.values.name}
              error={errors.name}
            />
            <FormField
              id={FIELD_ID.email}
              name="email"
              type="email"
              label={T.labels.email}
              placeholder={T.placeholders.email}
              autoComplete="email"
              defaultValue={state.values.email}
              error={errors.email}
            />
            <FormField
              multiline
              id={FIELD_ID.message}
              name="message"
              label={T.labels.message}
              placeholder={T.placeholders.message}
              hint={T.messageHint}
              defaultValue={state.values.message}
              error={errors.message}
            />

            {/* Пастка для ботів: не видно, не в Tab, прихована від скрінрідерів. */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-check">Не заповнюйте це поле</label>
              <input id="contact-check" name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="pt-2">
              <Button type="submit" disabled={pending} className="w-full min-[641px]:w-auto">
                {pending ? (
                  T.sending
                ) : (
                  <>
                    {T.submit} <Icon name="arrow-right" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
