import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Reveal } from './Reveal';

type Args = ComponentProps<typeof Reveal>;

const meta: Meta<Args> = {
  title: 'Components/Reveal',
  component: Reveal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Обгортка для появи блока при скролі: блок тане з прозорості й виїжджає знизу один раз, коли заходить в екран.

**Параметри.**
- \`step\`: черга. 0 без затримки, 1 пізніше на \`--motion-stagger\`, 2 на два кроки. Для сусідніх блоків, що з'являються разом.
- \`className\`: класи обгортки (наприклад \`flex\`, щоб вкладена картка тягнулась на висоту).

**Варіанти й стани.**
- До появи: прозорий і зсунутий на \`--motion-reveal-distance\`. Після: на місці, без трансформації.
- Без JS і при \`prefers-reduced-motion\` блок видно одразу.
- Щоб побачити ефект знову, перезавантажте історію й прокрутіть вниз.

**Токени.** \`--motion-reveal-duration\`, \`--motion-reveal-distance\`, \`--motion-stagger\`, \`--motion-ease-out\`; \`bg-surface\`, \`text-text\`.

**Коли використовувати.** Для великих блоків, що заходять в екран при скролі: вміст секцій, картки, текст кейсу. Не обгортай головне зображення сторінки (воно має бути одразу) і не вкладай \`Reveal\` в \`Reveal\`. \`Section\` уже обгортає свій вміст сам.

**Як брати в код.**
\`\`\`tsx
import { Reveal } from "@/components/Reveal";

<Reveal step={1}>...</Reveal>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    step: { control: 'inline-radio', options: [0, 1, 2], description: 'Черга' },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
  },
  args: { step: 0, children: null },
  render: ({ step }) => (
    <div className="flex flex-col gap-8">
      <p className="font-body text-body text-text-body">Прокрутіть униз: блоки з'являться по черзі.</p>
      <div className="h-[80vh]" />
      <Reveal>
        <div className="bg-surface p-6 font-body text-body text-text">Блок без затримки</div>
      </Reveal>
      <Reveal step={step}>
        <div className="bg-surface p-6 font-body text-body text-text">Блок із чергою: step {step}</div>
      </Reveal>
      <div className="h-[40vh]" />
    </div>
  ),
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
