"use server";

import { EMPTY_VALUES, readValues, TRAP_FIELD, validateContact } from "@/lib/contact";
import type { ContactState } from "@/lib/contact";

/**
 * Серверна функція форми заявки. Перевіряє ті самі правила, що й браузер.
 * Лист поки не надсилається: це наступний крок.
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

  // TODO: надіслати лист.
  return { status: "success", errors: {}, values: EMPTY_VALUES };
}
