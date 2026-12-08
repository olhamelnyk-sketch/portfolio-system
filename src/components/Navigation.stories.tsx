import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Navigation } from './Navigation';

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Меню сайту: «work», «about», «contact». Пункти завжди стоять у рядок.

**Параметри.**
- \`items\`: пункти \`{ label, href }\`. За замовчуванням три пункти сайту.
- \`active\`: \`label\` активного пункту; він отримує \`aria-current="page"\`.
- \`className\`.

**Варіанти й стани.**
- Default: текст \`text\`, шрифт \`font-body\`, розмір \`text-button\`.
- Hover: текст \`accent\`.
- Focus: контур \`accent\` з відступом (видно при Tab).
- Активний пункт: текст \`accent\` і підкреслення.
- Усі екрани: пункти завжди в рядок, без згортання. Проміжок між ними: 16px, від 381px — 24px, від 641px — 32px.

**Токени.** \`text\`, \`accent\`, \`font-body\`, \`text-button\`.

**Коли використовувати.** Для головного меню сайту в шапці. Для посилання зі стрілкою в тексті бери \`ArrowLink\`, для дії — \`Button\`. Більше чотирьох-п'яти пунктів у рядок на телефоні не вміщається.

**Як брати в код.**
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation active="about" />
<Navigation items={[{ label: "work", href: "/work" }]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    active: { control: 'select', options: ['', 'work', 'about', 'contact'], description: 'Активний пункт' },
    items: { table: { disable: true } },
  },
  args: { active: 'about' },
  decorators: [
    (Story) => (
      <div className="flex justify-end bg-header-bg p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
