import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ContactForm } from './ContactForm';

const meta = {
  title: 'Components/ContactForm',
  component: ContactForm,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Форма заявки в секції «contact»: заголовок «Hiring enquiries», підзаголовок, поля Name, Email, Message і кнопка «Send message». Серверна функція \`submitContact\` (\`src/app/actions.ts\`) перевіряє поля й надсилає лист через Resend (ключ у \`RESEND_API_KEY\`). У Storybook ключа немає, тож надсилання покаже стан збою.

**Параметри.** \`className\`: відступ зверху від сусіднього блоку. Тексти, перевірки й ліміт лежать у \`src/lib/contact.ts\`.

**Варіанти й стани** (перевіряйте натисканням кнопки):
- Початковий: поля \`FormField\`, під повідомленням підказка «Up to 1000 characters.». Поки людина друкує, помилок немає.
- Помилки: «Please fill in this field.» для порожніх полів, «Please enter a valid email address.» для пошти не у форматі name@example.com. Після натискання над формою зведення (рамка \`danger\`, заголовок «Please fix the following:», кожна помилка — посилання на своє поле з назвою поля), фокус переходить на зведення. Біля поля той самий текст, \`aria-invalid\`, \`aria-describedby\`, прихований префікс «Помилка:». Введене не стирається.
- Надсилання: кнопка вимкнена з текстом «Sending…», повторне натискання нічого не надсилає.
- Успіх (заголовок зелений, колір \`success\`; перед ним анімація: кружечок \`line\` малюється, потім галочка \`success\`; при зменшеному русі системи вона одразу готова; текст під ним \`text-body\`): під текстом друга кнопка \`outline\` «send another message» повертає порожню форму з фокусом на Name. Форма зникає, у контейнері \`role="status"\` з'являється «Thank you for your message» і «Your message has been received. I will respond within one business day.».
- Технічний збій (немає ключа, виняток, помилка Resend): успіх не показується, форма лишається з усім введеним, над нею в рамці \`danger\` «Something went wrong» і «Your message couldn't be sent. Please try again or contact me directly by email.»; причина йде в \`console.error\` на сервері.
- Пастка для ботів: приховане поле \`form_check\`; якщо заповнене, сервер відповідає успіхом і нічого не робить.
- Адаптив: одна колонка до 728px; на телефоні (до 640px) кнопка на всю ширину.

**Токени.** \`text\`, \`text-body\`, \`danger\`, \`success\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`tracking-tight\`, \`text-body\`, \`text-small\`, \`rounded-card\`.

**Коли використовувати.** Один раз, у секції Contact на головній.

**Як брати в код.**
\`\`\`tsx
import { ContactForm } from "@/components/ContactForm";

<ContactForm className="mt-12 min-[641px]:mt-16" />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof ContactForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
