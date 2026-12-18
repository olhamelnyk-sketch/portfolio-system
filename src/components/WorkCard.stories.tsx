import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { WorkCard } from './WorkCard';

const meta = {
  title: 'Components/WorkCard',
  component: WorkCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Картка роботи в тонкій рамці з полями: обкладинка всередині рамки, мета-рядок (тип проєкту й команда в одному рядку) над назвою, назва і короткий опис.

**Параметри.**
- \`title\`: назва роботи.
- \`meta\`: мета-рядок над назвою (наприклад, «Product design · 2024»), \`accent\`, жирний.
- \`metaEnd\`: праворуч у тому ж рядку (наприклад, «Team of 3»), \`text\`; якщо не вміщається, переходить під мета.
- \`description\`: короткий опис.
- \`href\`: якщо заданий, назва стає посиланням, клікабельною стає вся картка.
- \`image\`: \`{ src, alt }\`; без неї показується заглушка.
- \`className\`.

**Варіанти й стани.**
- Default: рамка \`line\`, фон \`surface\`, назва \`text\`, мета-рядок \`accent\` над назвою, команда \`text\`, опис \`text-body\`, обкладинка \`placeholder\`.
- Телефон і планшет (до 1024px або сенсорний екран, з \`href\`): наведення немає, внизу картки завжди видно смугу \`accent-tint\` з темним написом «view project» і стрілкою.
- Hover (комп'ютер, лише з \`href\`): обкладинка повільно наближається на 5%, а знизу виїжджає така сама смуга \`accent-tint\` з темним «view project» (0,5 с). Рамка й назва колір не міняють. З reduced motion обкладинка нерухома, а смуга з'являється без переходу.
- Focus (Tab, лише з \`href\`): контур \`accent\` навколо всієї картки з відступом.
- Кути \`rounded-card\` (прямі). Пропорції обкладинки \`aspect-cover\`.

**Токени.** \`line\`, \`surface\`, \`text\`, \`text-body\`, \`accent\`, \`placeholder\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`text-body\`, \`text-small\`, \`aspect-cover\`, \`rounded-card\`.

**Коли використовувати.** У сітці робіт на головній і на сторінці work. Без \`href\` картка не клікабельна (для робіт, чия сторінка ще не готова). Не клади в опис більше двох речень.

**Як брати в код.**
\`\`\`tsx
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="Fintech app"
  meta="Product design · 2024"
  metaEnd="Team of 3"
  description="Redesign of the onboarding flow."
  href="/work/fintech"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    meta: { control: 'text' },
    metaEnd: { control: 'text' },
    description: { control: 'text' },
    href: { control: 'text', description: 'Порожнє: картка не клікабельна' },
    image: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  args: {
    title: 'Fintech app',
    meta: 'Product design · 2024',
    metaEnd: 'Team of 3',
    description: 'Redesign of the onboarding flow: fewer steps, clearer language.',
    href: '#',
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full">
      <WorkCard {...args} href={args.href || undefined} />
    </div>
  ),
};
