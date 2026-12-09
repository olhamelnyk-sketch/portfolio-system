"use server";

import { Resend } from "resend";
import { EMPTY_VALUES, readValues, TRAP_FIELD, validateContact } from "@/lib/contact";
import type { ContactState, ContactValues } from "@/lib/contact";

const FROM = "Портфоліо <onboarding@resend.dev>";
const TO = ["olhamelnyk2@gmail.com"];

/** Надсилає заявку листом через Resend. Кидає виняток, якщо лист не пішов. */
async function sendContactEmail(values: ContactValues) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  // Клієнт створюємо тут, а не на рівні файлу: ключ читається лише під час запиту.
  const resend = new Resend(apiKey);

  // Тема без переносів рядка, щоб ім'я з форми не могло додати власні заголовки.
  const name = values.name.replace(/[\r\n]+/g, " ");

  const { error } = await resend.emails.send({
    from: FROM,
    to: TO,
    replyTo: values.email,
    subject: `Заявка з сайту від ${name}`,
    text: [`Ім'я: ${name}`, `Пошта: ${values.email}`, "", "Повідомлення:", values.message].join("\n"),
  });

  if (error) throw new Error(`${error.name}: ${error.message}`);
}

/**
 * Серверна функція форми заявки: перевіряє ті самі правила, що й браузер,
 * і надсилає лист через Resend. Будь-який збій (немає ключа, виняток, error у відповіді)
 * не показується як успіх: форма лишається з уже введеним, над нею повідомлення про збій.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Пастка для ботів заповнена: відповідаємо як на успіх і нічого не робимо.
  const trap = formData.get(TRAP_FIELD);
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "success", errors: {}, values: EMPTY_VALUES };
  }

  const values = readValues(formData);
  const errors = validateContact(values);

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  try {
    await sendContactEmail(values);
  } catch (error) {
    // Лише текст помилки, без ключа: видно в терміналі dev-сервера й у логах Vercel.
    console.error("Contact form: email was not sent:", error instanceof Error ? error.message : String(error));
    return { status: "failed", errors: {}, values };
  }

  // Введене повертаємо й тут: поки форма згасає, поля не порожніють.
  return { status: "success", errors: {}, values };
}
