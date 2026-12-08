import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { BrainDrawing } from './BrainDrawing';

type Args = ComponentProps<typeof BrainDrawing> & { size: 'w-60' | 'w-80' | 'w-96' };

const meta: Meta<Args> = {
  title: 'Components/BrainDrawing',
  component: BrainDrawing,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Мозок: суцільна лінія, що «малюється» від початку до кінця при завантаженні сторінки. Ілюстрація в Hero.

**Параметри.**
- \`className\`: розмір і колір. Пропорції задає клас \`aspect-brain\`, ширину задавай класом (\`w-60\`, \`w-80\`...).
- У Controls \`size\` лише підбирає ширину для перегляду.

**Варіанти й стани.**
- Один вигляд: контур \`currentColor\` (за замовчуванням \`text\`), тому йде за темою.
- Анімація малювання (клас \`brain-draw\` у \`globals.css\`) запускається при завантаженні; щоб побачити її знову, перезавантажте історію. При \`prefers-reduced-motion\` малюнок одразу готовий.
- Не інтерактивна. \`role="img"\` і \`aria-label\`: «Line drawing of a brain».

**Токени.** \`text\`, \`aspect-brain\`.

**Коли використовувати.** Як головна ілюстрація першого екрана. Не повторюй її на інших сторінках: це підпис сайту.

**Як брати в код.**
\`\`\`tsx
import { BrainDrawing } from "@/components/BrainDrawing";

<BrainDrawing className="aspect-brain w-60 text-text" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['w-60', 'w-80', 'w-96'], description: 'Ширина' },
    className: { table: { disable: true } },
  },
  args: { size: 'w-80' },
  render: ({ size }) => <BrainDrawing className={`aspect-brain ${size} text-text`} />,
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
