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
**Що це.** Форма заявки в секції «contact»: заголовок «Let’s connect», підзаголовок, поля name, email, message (підписи з малої літери) і кнопка «send a message». Серверна функція \`submitContact\` (\`src/app/actions.ts\`) перевіряє поля й надсилає лист через Resend (ключ у \`RESEND_API_KEY\`). У Storybook ключа немає, тож надсилання покаже стан збою.

**Параметри.** \`className\`: відступ зверху від сусіднього блоку. Тексти, перевірки й ліміт лежать у \`src/lib/contact.ts\`.

**Варіанти й стани** (перевіряйте натисканням кнопки):
- Початковий: поля \`FormField\`, під полем message справа лічильник «0 / 1000», який оновлюється під час набору («237 / 1000»); коли лишається менше 100 символів, він жирніший і кольору заголовків, а при перевищенні ліміту стає кольору \`danger\` з іконкою (ще до натискання кнопки). Поки людина друкує, помилок немає.
- Помилки: «Please fill in this field.» для порожніх полів, «Please enter a valid email address.» для пошти не у форматі name@example.com. Показуються лише біля поля з помилкою (межа й текст \`danger\`, іконка, \`aria-invalid\`, \`aria-describedby\`, прихований префікс «Помилка:»); зведення над формою немає. Після натискання кнопки фокус переходить на перше поле з помилкою. Помилка «забагато символів» зникає сама, щойно текст вкладається в ліміт, і знову показується лічильник. Введене не стирається.
- Надсилання: кнопка вимкнена з текстом «Sending…», повторне натискання нічого не надсилає.
- Успіх (перехід повільний і плавний, ≈ 2 с): за першу секунду поля згортаються й згасають, кнопка «send a message» стискається в кружечок (рамка \`line\`, текст згасає), а футер водночас підтягується вгору. За другу секунду одночасно малюється галочка \`success\` і проявляється текст. Місце під текст закріплене заздалегідь, тож у момент появи тексту нічого не стрибає. Поруч з кружечком проявляється зелений (\`success\`) заголовок «Thank you for your message», текст \`text-body\` «Your message has been received. I will respond within one business day.» і друга, третинна кнопка (\`tertiary\`, лише текст) «send another message» зі стрілкою \`arrow-right\`, (з'являється дуже плавно, 1,4 с, через 1 с після тексту), яка повертає порожню форму з фокусом на name (поля плавно розкриваються за 1 с). Контейнер \`role="status"\` є завжди. При зменшеному русі в системі (\`prefers-reduced-motion\`) переходу немає: форма одразу замінюється готовим повідомленням.
- Технічний збій (немає ключа, виняток, помилка Resend): успіх не показується, форма лишається з усім введеним, над нею в рамці \`danger\` «Something went wrong» і «Your message couldn't be sent. Please try again or contact me directly by email.»; причина йде в \`console.error\` на сервері.
- Пастка для ботів: приховане поле \`form_check\`; якщо заповнене, сервер відповідає успіхом і нічого не робить.
- Адаптив: одна колонка до 728px; на телефоні (до 640px) кнопка на всю ширину.

**Токени.** \`text\`, \`text-body\`, \`danger\`, \`success\`, \`font-display\`, \`font-body\`, \`text-title\`, \`text-body\`, \`text-small\`, \`rounded-card\`.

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
