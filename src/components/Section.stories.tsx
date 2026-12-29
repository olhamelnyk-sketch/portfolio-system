import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ArrowLink } from './ArrowLink';
import { Section } from './Section';

type Args = ComponentProps<typeof Section> & { hasAction: boolean };

const meta: Meta<Args> = {
  title: 'Components/Section',
  component: Section,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
**Що це.** Основа секції сторінки: мітка (Jura 300 великими літерами, в один рядок), під нею вміст; у рядку мітки тонка лінія до правого краю замість розділювачів між секціями. Усі секції головної (selected work, about me, contact) побудовані на ній.

**Параметри.**
- \`label\`: мітка секції, наприклад «selected work».
- \`id\`: якір для меню; мітка отримує \`id\` виду \`<id>-label\` для \`aria-labelledby\`.
- \`headingAs\`: рівень заголовка мітки (\`h2\` за замовчуванням, \`h1\` на сторінці, де секція головна).
- \`marker\`: коротка сіра лінія перед текстом мітки (за замовчуванням є).
- \`hideLabel\`: мітка лише для екранних читачів, без ліній (на \`/work\`).
- \`above\`: вміст над міткою (на \`/work\` це посилання «back»).
- \`before\`: вміст перед міткою в одному рядку (наприклад, стрілка «back»).
- \`action\`: дія праворуч від мітки (наприклад, посилання).
- \`topClassName\`: верхній відступ секції (за замовчуванням \`--section-pad\`; на \`/work\` 48px).
- \`contentClassName\`: відступ між міткою й вмістом (за замовчуванням 32px, від 641px 64px).
- \`bottomClassName\`: нижній відступ секції (за замовчуванням \`--section-pad\`); Contact ставить 100px до футера на всіх екранах.
- \`className\`, \`children\`.

**Варіанти й стани.**
- Не інтерактивна. Мітка: \`font-body\` (Jura), \`text-section\`, жирність 300, UPPERCASE, розрідження \`tracking-wider\`, колір \`text\`. Не переноситься. На телефоні (до 641px) мітка по центру між двома лініями \`line\` (без стрілки \`before\`), від 641px ліворуч: коротка лінія, текст і лінія до правого краю. Перед текстом коротка лінія \`line\` завширшки 32px і заввишки 1px, відступ до тексту 16px; після тексту така сама лінія тягнеться до правого краю колонки. Фону й рамок немає.
- Вертикальний відступ \`py-section\`, бічне поле \`px-gutter\`, колонка \`max-w-page\`.
- Розділювач іде по сітці колонки, а не на всю ширину екрана.

**Токени.** \`text\`, \`line\`, \`font-body\`, \`text-section\`, \`py-section\`, \`px-gutter\`, \`max-w-page\`.

**Коли використовувати.** Для кожного великого блоку головної й майбутніх сторінок. Не вкладай секцію в секцію.

**Як брати в код.**
\`\`\`tsx
import { Section } from "@/components/Section";

<Section id="work" label="selected work">
  …вміст…
</Section>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    headingAs: { control: 'inline-radio', options: ['h1', 'h2'] },
    hasAction: { control: 'boolean', description: 'Дія праворуч від мітки' },
    id: { table: { disable: true } },
    action: { table: { disable: true } },
    className: { table: { disable: true } },
    contentClassName: { table: { disable: true } },
    bottomClassName: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { label: 'selected work', hasAction: false, id: 'demo' },
  render: ({ hasAction, ...args }) => (
    <Section {...args} action={hasAction ? <ArrowLink href="#">view all</ArrowLink> : undefined}>
      <p className="font-body text-body leading-text text-text-body">
        Вміст секції. Відступ від мітки 32px на телефоні й 64px від 641px; лінія внизу іде по колонці.
      </p>
    </Section>
  ),
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
