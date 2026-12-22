"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { submitContact } from "@/app/actions";
import {
  CONTACT_TEXT as T,
  EMPTY_VALUES,
  FIELD_ORDER,
  INITIAL_STATE,
  MESSAGE_MAX,
  TRAP_FIELD,
  readValues,
  validateContact,
} from "@/lib/contact";
import type { ContactErrors, ContactField, ContactState } from "@/lib/contact";
import { Button } from "./Button";
import { FormField } from "./FormField";
import { Icon } from "./Icon";

/** Кружечок (`line`) з галочкою (`success`): кружечок уже є від кнопки, галочка малюється разом з появою тексту. */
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
      <circle className="stroke-line" cx="14" cy="14" r="12.5" />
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

/**
 * Тривалість переходу форма → успіх, мс: за цей час поля згортаються й згасають, кнопка стискається
 * в кружечок (рамка `line`), а футер підтягується вгору (висота блоку плавно доходить до висоти успіху).
 * Далі одночасно малюється галочка й проявляється текст (див. .success-mark-check, .fade-in).
 */
const LEAVE_MS = 1000;
/** Діаметр кружечка (px): збігається з SuccessMark. */
const MARK_SIZE = 28;

type ContactFormProps = { className?: string };

/**
 * Форма заявки в секції contact. Перевірки на кліку кнопки (не під час набору) і ті самі на сервері.
 * Помилки: текст і стан «помилка» біля кожного поля, без зведення над формою; фокус на першому полі з помилкою.
 * Успіх: поля згортаються й згасають, кнопка стискається в кружечок, у ньому малюється галочка, потім
 * проявляється текст у контейнері role="status" (він є на сторінці завжди); при prefers-reduced-motion перехід миттєвий.
 * Збій надсилання листа: форма лишається з введеним, над нею повідомлення про збій (той самий контейнер).
 */
export function ContactForm({ className }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, INITIAL_STATE);
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);
  // Захист від повторного надсилання, поки відповідь сервера ще не прийшла.
  const sendingRef = useRef(false);
  // Скільки символів у полі message зараз (null: ще не друкували, беремо збережене значення).
  const [typedLength, setTypedLength] = useState<number | null>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const errors = clientErrors ?? state.errors;
  // «send another message»: ховаємо успіх і показуємо порожню форму (наступна відповідь сервера — новий state).
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const succeeded = state.status === "success" && state !== dismissed;
  // Перехід: спершу форма за LEAVE_MS перетворюється на кружечок (leaving), потім на її місці з'являється успіх (success).
  const [shown, setShown] = useState<ContactState | null>(null);
  const success = succeeded && shown === state;
  const leaving = succeeded && !success;
  // Форма щойно повернулась після «send another message»: поля плавно розкриваються (.form-reveal).
  const reopened = state === dismissed;
  const values = reopened ? EMPTY_VALUES : state.values;
  const messageLength = typedLength ?? Array.from(values.message).length;
  // Збій надсилання: поля в порядку, лист не пішов. Поки йде нове надсилання, повідомлення ховаємо.
  const failed = state.status === "failed" && !pending;

  // Відповідь сервера: знімаємо блокування; якщо є помилки, фокус на перше поле з помилкою.
  useEffect(() => {
    sendingRef.current = false;
    if (state.status === "error") focusFirstInvalid(state.errors);
  }, [state]);

  // Після успіху кнопка стискається в кружечок, потім показуємо успіх; при prefers-reduced-motion переходимо одразу.
  useEffect(() => {
    if (!succeeded) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = morphRef.current;
    if (el && !reduce) {
      // Ширина й висота кнопки задаються в px, щоб CSS міг їх анімувати до розміру кружечка.
      el.style.width = `${el.offsetWidth}px`;
      el.style.height = `${el.offsetHeight}px`;
      void el.offsetWidth;
      el.style.width = `${MARK_SIZE}px`;
      el.style.height = `${MARK_SIZE}px`;
    }
    // Висота блоку (з тією самою кривою, що й згортання полів) йде від поточної до висоти успіху,
    // тож футер підтягується рівно ту секунду, поки форма зникає, і зупиняється разом з нею.
    const root = rootRef.current;
    const form = root?.querySelector("form");
    const placeholder = root?.querySelector<HTMLElement>("[data-success-space]");
    if (root && form && placeholder && !reduce) {
      const from = root.offsetHeight;
      // Висота успіху = поточна висота блоку мінус форма (з її верхнім відступом) плюс невидимий дубль успіху.
      const formBox = form.offsetHeight + parseFloat(getComputedStyle(form).marginTop);
      const to = from - formBox + placeholder.offsetHeight;
      root.style.transition = "none";
      root.style.height = `${from}px`;
      void root.offsetHeight;
      root.style.transition = `height ${LEAVE_MS}ms ease-in-out`;
      root.style.height = `${to}px`;
    }
    const timer = setTimeout(() => {
      setShown(state);
      if (root) {
        root.style.transition = "";
        root.style.height = "";
      }
    }, reduce ? 0 : LEAVE_MS);
    return () => {
      clearTimeout(timer);
      if (root) {
        root.style.transition = "";
        root.style.height = "";
      }
    };
  }, [succeeded, state]);

  // Кнопка «send another message» зникає разом з успіхом, тож фокус переходить на перше поле.
  useEffect(() => {
    if (dismissed) document.getElementById(FIELD_ID.name)?.focus({ preventScroll: true });
  }, [dismissed]);

  // Скільки символів у message; якщо була помилка «забагато» і текст уже в межах ліміту, помилка зникає одразу.
  function handleMessageChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const length = Array.from(event.currentTarget.value).length;
    setTypedLength(length);
    if (errors.message === T.errors.messageTooLong && length <= MESSAGE_MAX) {
      setClientErrors({ ...errors, message: undefined });
    }
  }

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
    <div ref={rootRef} className={["max-w-(--measure-contact)", className].filter(Boolean).join(" ")}>
      <h3 className="font-display text-title font-bold text-text">{T.title}</h3>
      <p className="mt-4 font-body text-body font-normal leading-text text-text-body">{T.lead}</p>

      {/* Контейнер є на сторінці завжди: текст успіху чи збою підставляється після надсилання. */}
      <div role="status" className="font-body text-body leading-text text-text">
        {success && (
          <div className="mt-8">
            <p className="flex items-center gap-3 font-bold text-success">
              <SuccessMark />
              <span className="fade-in">{T.success.title}</span>
            </p>
            <p className="fade-in mt-2 text-text-body">{T.success.text}</p>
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
        <Button variant="tertiary" onClick={() => {
            setTypedLength(null);
            setDismissed(state);
          }} className="fade-in-delayed mt-6">
          {T.sendAnother} <Icon name="arrow-right" slide="right" />
        </Button>
      )}

      {/* Форма й місце під успіх лежать в одній клітинці сітки: поки форма згортається, висота блоку
          вже дорівнює висоті успіху (невидимий дубль), тож текст при появі нічого не зсуває. */}
      <div className="grid">
        {leaving && (
          <div aria-hidden="true" data-success-space className="invisible col-start-1 row-start-1 self-start">
            <div className="mt-8 font-body text-body leading-text">
              <p className="flex items-center gap-3 font-bold">
                <span className="size-7 shrink-0" />
                {T.success.title}
              </p>
              <p className="mt-2">{T.success.text}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1 font-body text-button font-bold leading-text">
              {T.sendAnother} <Icon name="arrow-right" slide="right" />
            </span>
          </div>
        )}
        {!success && (
        <>
          <form
            action={formAction}
            onSubmit={handleSubmit}
            noValidate
            inert={leaving}
            className="col-start-1 row-start-1 mt-8 flex flex-col"
          >
            {/* Поля згортаються по висоті (grid 1fr → 0fr) і згасають, поки кнопка стискається в кружечок. */}
            <div
              className={[
                "grid transition-[grid-template-rows,opacity] duration-[1000ms] ease-in-out motion-reduce:transition-none",
                leaving ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]",
                reopened && "form-reveal",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="flex flex-col gap-6 pb-8">
                  <FormField
                    id={FIELD_ID.name}
                    name="name"
                    label={T.labels.name}
                    placeholder={T.placeholders.name}
                    autoComplete="name"
                    defaultValue={values.name}
                    error={errors.name}
                  />
                  <FormField
                    id={FIELD_ID.email}
                    name="email"
                    type="email"
                    label={T.labels.email}
                    placeholder={T.placeholders.email}
                    autoComplete="email"
                    defaultValue={values.email}
                    error={errors.email}
                  />
                  <FormField
                    multiline
                    id={FIELD_ID.message}
                    name="message"
                    label={T.labels.message}
                    placeholder={T.placeholders.message}
                    counter={{ value: messageLength, max: MESSAGE_MAX }}
                    onChange={handleMessageChange}
                    defaultValue={values.message}
                    error={errors.message}
                  />

                  {/* Пастка для ботів: не видно, не в Tab, прихована від скрінрідерів. */}
                  <div aria-hidden="true" className="sr-only">
                    <label htmlFor="contact-check">Не заповнюйте це поле</label>
                    <input id="contact-check" name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
                  </div>
                </div>
              </div>
            </div>

            {/* Кнопка: після успіху текст згасає, а обгортка стискається до кружечка з рамкою `line`, в якому малюється галочка. */}
            <div
              ref={morphRef}
              className={[
                "relative w-full self-start overflow-hidden ring-[1.5px] ring-inset min-[641px]:w-fit",
                reopened && "fade-in",
                "transition-[width,height,background-color,box-shadow,border-radius] duration-[1000ms] ease-in-out motion-reduce:transition-none",
                leaving ? "rounded-control bg-transparent ring-line" : "rounded-card bg-btn-bg ring-transparent",
              ].join(" ")}
            >
              <div className={["transition-opacity duration-500 ease-in-out motion-reduce:transition-none", leaving && "opacity-0"].filter(Boolean).join(" ")}>
                <Button type="submit" disabled={pending} className="w-full min-[641px]:w-auto">
                  {pending ? (
                    T.sending
                  ) : (
                    <>
                      {T.submit} <Icon name="arrow-right" slide="right" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </>
        )}
      </div>
    </div>
  );
}
