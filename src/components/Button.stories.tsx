import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Кнопка й посилання-кнопка сайту: «see work», «contact me». Без \`href\` це \`<button>\`, з \`href\` — посилання (\`next/link\`).

**Параметри.**
- \`variant\`: \`primary\` (за замовчуванням), \`outline\` або \`tertiary\` (той самий вигляд, що в ArrowLink «view all work», стрілку (за потреби) додають у вмісті кнопки: текст без підкреслення, рамки, фону, відступів і мінімальної висоти; наведення → \`accent\`; для другорядних дій, напр. «send another message»).
- \`compact\`: нижча кнопка. \`thin\`: тонка (рамка й текст Jura 300, блок Contact). \`fullWidth\`: на всю ширину.
- \`disabled\`: вимкнена (лише для кнопки без \`href\`). Робиться через \`aria-disabled\`, тож кнопка лишається у фокусі, а клік нічого не робить.
- \`disabledReason\`: пояснення під вимкненою кнопкою; зв'язане з нею через \`aria-describedby\`.
- \`section\`: id секції головної (разом із \`href\` виду «/#id»): на головній кнопка плавно скролить до неї тією ж швидкістю, що пункти меню.
- \`href\`, \`className\`, \`children\` та решта атрибутів \`<button>\` / \`<a>\`.

**Варіанти й стани.**
- \`primary\`: \`bg-btn-bg\` і \`text-btn-text\`; наведення → \`bg-btn-hover-bg\` і \`text-btn-hover-text\` (у світлій темі \`accent\` з \`on-accent\`, у темній трохи темніший \`accent\` (#de623a), колір тексту не міняється; у темній темі сама кнопка акцентного кольору, щоб не виглядала сірою й неактивною).
- \`outline\`: рамка \`border-text\`, текст \`text-text\`; наведення → рамка й текст \`accent\`, фон \`accent-tint\`.
- Натискання (pressed, зокрема на телефоні й планшеті): ті самі кольори, що при наведенні.
- Фокус з клавіатури (Tab): контур \`outline-accent\` з відступом від кнопки.
- Disabled: напівпрозора, \`cursor-not-allowed\`, без наведення; пояснення під нею кольору \`text-body\`.
- Шрифт \`font-body\` (Jura), розмір \`text-button\`, жирність 700 (у \`thin\` — 300). Кути \`rounded-card\` (прямі).

**Токени.** \`btn-bg\`, \`btn-text\`, \`btn-hover-bg\`, \`btn-hover-text\`, \`accent\`, \`on-accent\`, \`accent-tint\`, \`text\`, \`text-body\`, \`font-body\`, \`text-button\`, \`rounded-card\`.

**Коли використовувати.** \`primary\` — головна дія блоку (одна на екран), \`outline\` — друга за важливістю. Для переходу на іншу сторінку чи якір став \`href\`, для дії на сторінці — кнопку. Вимикай кнопку лише з \`disabledReason\`, щоб було видно, чому вона недоступна. Для посилання зі стрілкою в тексті бери \`ArrowLink\`.

**Як брати в код.**
\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="/work">see work</Button>
<Button variant="outline" href="#contact">contact me</Button>
<Button disabled disabledReason="Спершу заповніть пошту.">send</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'outline', 'tertiary'] },
    compact: { control: 'boolean' },
    thin: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    disabledReason: { control: 'text' },
    children: { control: 'text' },
  },
  args: {
    children: 'see work',
    variant: 'primary',
    compact: false,
    thin: false,
    fullWidth: false,
    disabled: false,
    disabledReason: 'Кнопка недоступна, поки не заповнено форму.',
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
