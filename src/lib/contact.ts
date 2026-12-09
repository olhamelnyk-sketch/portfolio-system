/**
 * Форма заявки: поля, тексти помилок і перевірки.
 * Спільні для браузера (ContactForm) і сервера (src/app/actions.ts).
 */

export const MESSAGE_MAX = 1000;

/** Назва поля-пастки для ботів: нейтральна, щоб браузер не підставив туди автозаповнення. */
export const TRAP_FIELD = "form_check";

export type ContactField = "name" | "email" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactState = {
  status: "idle" | "error" | "failed" | "success";
  errors: ContactErrors;
  /** Введені значення: повертаються з сервера, щоб React не стер поля після action. */
  values: ContactValues;
};

export const EMPTY_VALUES: ContactValues = { name: "", email: "", message: "" };
export const INITIAL_STATE: ContactState = { status: "idle", errors: {}, values: EMPTY_VALUES };

export const CONTACT_TEXT = {
  title: "Hiring enquiries",
  lead: "For recruitment opportunities or questions about my work, feel free to get in touch.",
  labels: { name: "Name", email: "Email", message: "Message" },
  placeholders: { name: "Your name", email: "Your email address", message: "Write your message..." },
  messageHint: "Up to 1000 characters.",
  submit: "Send message",
  sending: "Sending…",
  summaryTitle: "Please fix the following:",
  errors: {
    nameEmpty: "Please fill in this field.",
    emailEmpty: "Please fill in this field.",
    emailFormat: "Please enter a valid email address.",
    messageEmpty: "Please fill in this field.",
    messageTooLong: "Message must be 1000 characters or fewer.",
  },
  success: {
    title: "Thank you for your message",
    text: "Your message has been received. I will respond within one business day.",
  },
  sendAnother: "send another message",
  failure: {
    title: "Something went wrong",
    text: "Your message couldn't be sent. Please try again or contact me directly by email.",
  },
} as const;

/** Порядок полів у формі: у ньому ж стоять помилки в зведенні. */
export const FIELD_ORDER: ContactField[] = ["name", "email", "message"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Значення з форми, без пробілів на початку й у кінці. */
export function readValues(formData: FormData): ContactValues {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  return { name: get("name"), email: get("email"), message: get("message") };
}

export function validateContact(values: ContactValues): ContactErrors {
  const { errors: t } = CONTACT_TEXT;
  const errors: ContactErrors = {};

  if (!values.name) errors.name = t.nameEmpty;

  if (!values.email) errors.email = t.emailEmpty;
  else if (!EMAIL_RE.test(values.email)) errors.email = t.emailFormat;

  if (!values.message) errors.message = t.messageEmpty;
  else if (Array.from(values.message).length > MESSAGE_MAX) errors.message = t.messageTooLong;

  return errors;
}
