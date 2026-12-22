import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from './FormField';

type Args = {
  label: string;
  defaultValue: string;
  placeholder: string;
  multiline: boolean;
  hint: string;
  counterValue: number;
  counterMax: number;
  hasError: boolean;
  errorText: string;
  disabled: boolean;
};

const meta: Meta<Args> = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Поле з підписом над ним: однорядкове (ім'я, пошта) або багаторядкове (повідомлення) у формі заявки. Підпис завжди над полем.

**Параметри.**
- \`label\`: текст підпису (обов'язковий, зв'язаний з полем через \`htmlFor\`).
- \`error\`: текст помилки. Якщо заданий, поле в стані помилки (\`aria-invalid\`, текст під полем зв'язаний через \`aria-describedby\`).
- \`multiline\`: багаторядкове поле (\`<textarea>\`, 5 рядків, висоту можна тягнути).
- \`counter\`: лічильник символів під полем справа, «237 / 1000» (\`{ value, max }\`: скільки введено з ліміту). Показується, поки немає помилки, замість \`hint\`; \`text-small\`, \`text-body\`. Коли лишається менше 100 символів: жирний, колір \`text\`; при перевищенні ліміту: жирний \`danger\` з іконкою \`error\` і \`aria-live="polite"\`. Зв'язаний із полем через \`aria-describedby\`.
- \`hint\`: підказка під полем (\`text-small\`, \`text-body\`), напр. ліміт символів. Поки є помилка, замість підказки показано помилку; \`aria-describedby\` веде на те, що видно.
- \`disabled\`: вимкнене поле.
- \`id\`: власний id поля. Потрібен, коли на поле треба вийти за id: посилання (\`href="#contact-email"\`) чи фокус із коду (так ContactForm ставить фокус на перше поле з помилкою). Без нього id створюється автоматично. Від нього утворюються id помилки (\`<id>-error\`) і підказки (\`<id>-hint\`).
- \`autoComplete\`: підказка браузеру для автозаповнення (\`name\`, \`email\`); для поля-пастки \`off\`.
- \`defaultValue\` / \`value\`, \`placeholder\`, \`type\`, \`name\` та решта атрибутів \`<input>\` (або \`<textarea>\` з \`multiline\`).

**Варіанти й стани.**
- Default: межа \`text-body\`, фон \`surface\`, кути \`rounded-card\` (прямі).
- Hover: межа стає \`text\`.
- Focus: другої рамки немає. Межа поля стає \`text\` (колір заголовків) і 2px завтовшки (другий піксель малюється всередину, розмір поля не змінюється). Видно при Tab і кліку. Поле з помилкою при фокусі лишається \`danger\`, теж 2px.
- Заповнене: текст \`text\`. У Controls змініть \`defaultValue\`.
- Помилка: межа \`danger\`, під полем іконка й текст \`danger\`; перед текстом візуально прихований префікс «Помилка:» для скрінрідерів.
- Disabled: напівпрозоре, \`cursor-not-allowed\`, без наведення.
- Підпис: \`font-body\`, \`text-small\`, жирність 700, колір \`text\`, відступ до поля 8px.

**Токени.** \`surface\`, \`text\`, \`text-body\`, \`danger\`, \`font-body\`, \`text-body\`, \`text-small\`, \`rounded-card\`.

**Коли використовувати.** Для будь-якого короткого текстового введення з підписом. Підпис не замінюй placeholder-ом. Помилку пиши так, щоб було зрозуміло, що виправити («Введіть пошту у форматі name@mail.com»). Для довгого тексту вмикай \`multiline\`; ліміт показуй підказкою \`hint\`, а не \`maxLength\` (інакше не буде помилки про задовгий текст).

**Як брати в код.**
\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField id="contact-email" label="Email" name="email" type="email" autoComplete="email" />
<FormField label="Email" error="Введіть пошту у форматі name@mail.com" />
<FormField label="Message" name="message" multiline hint="Up to 1000 characters." />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    defaultValue: { control: 'text', description: 'Значення поля (стан «заповнене»)' },
    placeholder: { control: 'text' },
    multiline: { control: 'boolean', description: 'Багаторядкове поле' },
    hint: { control: 'text', description: 'Підказка під полем' },
    counterValue: { control: { type: 'number', min: 0, max: 1200 }, description: 'Лічильник: поточна кількість (лише для багаторядкового, 0 = без лічильника)' },
    counterMax: { control: 'number', description: 'Лічильник: ліміт' },
    hasError: { control: 'boolean', description: 'Показати помилку' },
    errorText: { control: 'text', description: 'Текст помилки' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Email',
    defaultValue: '',
    placeholder: 'name@mail.com',
    multiline: false,
    hint: '',
    counterValue: 0,
    counterMax: 1000,
    hasError: false,
    errorText: 'Введіть пошту у форматі name@mail.com',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ hasError, errorText, multiline, hint, counterValue, counterMax, ...args }) => {
    const key = `${args.defaultValue}-${multiline}`;
    const counter = counterValue > 0 ? { value: counterValue, max: counterMax } : undefined;
    const shared = { ...args, hint: hint || undefined, counter, error: hasError ? errorText : undefined };
    return multiline ? <FormField key={key} multiline {...shared} /> : <FormField key={key} {...shared} />;
  },
};
