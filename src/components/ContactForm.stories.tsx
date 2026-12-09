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
**Що це.** Форма заявки в секції «contact»: заголовок «Hiring enquiries», підзаголовок, поля Name, Email, Message і кнопка «Send message». Лист поки не надсилається: серверна функція \`submitContact\` (\`src/app/actions.ts\`) лише перевіряє поля й повертає успіх.

**Параметри.** \`className\`: відступ зверху від сусіднього блоку. Тексти, перевірки й ліміт лежать у \`src/lib/contact.ts\`.

**Варіанти й стани** (перевіряйте натисканням кнопки):
- Початковий: поля \`FormField\`, під повідомленням підказка «Up to 1000 characters.». Поки людина друкує, помилок немає.
- Помилки: після натискання над формою зведення (рамка \`danger\`, заголовок «Please fix the following:», кожна помилка — посилання на своє поле), фокус переходить на зведення. Біля поля той самий текст, \`aria-invalid\`, \`aria-describedby\`, прихований префікс «Помилка:». Введене не стирається.
- Надсилання: кнопка вимкнена з текстом «Sending…», повторне натискання нічого не надсилає.
- Успіх: форма зникає, у контейнері \`role="status"\` з'являється «Thanks! Your message has been sent. I'll get back to you soon.».
- Пастка для ботів: приховане поле \`form_check\`; якщо заповнене, сервер відповідає успіхом і нічого не робить.
- Адаптив: одна колонка до 728px; на телефоні (до 640px) кнопка на всю ширину.

**Токени.** \`text\`, \`text-body\`, \`danger\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`tracking-tight\`, \`text-body\`, \`text-small\`, \`rounded-card\`.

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
