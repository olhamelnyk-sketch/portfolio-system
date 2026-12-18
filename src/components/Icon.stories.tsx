import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Icon } from './Icon';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Набір лінійних іконок сайту. Малюються кольором тексту (\`currentColor\`), тому йдуть за темою й станом елемента.

**Параметри.**
- \`name\`: \`moon\`, \`sun\`, \`download\`, \`copy\`, \`check\`, \`arrow-up-right\`, \`arrow-right\`, \`arrow-left\`, \`error\`, \`menu\`, \`close\`.
- \`size\`: розмір у px (за замовчуванням 20).
- \`slide\`: \`left\`, \`right\` або \`up-right\`: стрілка зсувається в свій бік (6px, для діагональної по 4px, 0,5 с), коли наводять або фокусують батька з класом \`group\`; без руху при reduced motion.
- Решта атрибутів \`<svg>\` (наприклад, \`className\`, \`strokeWidth\`).

**Варіанти й стани.**
- Іконка не має власних станів: колір береться від батька (наприклад, \`text-text\` або \`hover:text-accent\` на кнопці).
- Товщина лінії 1,5 (за замовчуванням), кінці округлі.
- Декоративна: \`aria-hidden\`. Якщо іконка єдиний вміст кнопки, дай кнопці \`aria-label\`.

**Токени.** Колір успадковується: \`text\`, \`accent\`, \`danger\` залежно від місця.

**Коли використовувати.** Коли потрібна одна з готових іконок. Нову іконку спершу додай у \`Icon.tsx\`, а не малюй окремо в компоненті.

**Як брати в код.**
\`\`\`tsx
import { Icon } from "@/components/Icon";

<Icon name="arrow-up-right" />
<Icon name="check" size={16} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    name: {
      control: 'select',
      options: ['moon', 'sun', 'download', 'copy', 'check', 'arrow-up-right', 'arrow-right', 'arrow-left', 'error', 'menu', 'close'],
    },
    size: { control: { type: 'number', min: 12, max: 64, step: 4 } },
    slide: { control: 'select', options: [undefined, 'left', 'right', 'up-right'] },
  },
  args: { name: 'arrow-up-right', size: 32 },
  decorators: [
    (Story) => (
      <div className="text-text">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
