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
**Що це.** Картка роботи в блоці Selected work: назва, обкладинка, мета-рядок (тип і рік, команда), короткий опис. Поки замість обкладинки сіра заглушка.

**Параметри.**
- \`title\`: назва роботи.
- \`meta\`: мета-рядок (наприклад, «Product design · 2024»), \`metaEnd\`: правий край мета-рядка (наприклад, «Team of 3»).
- \`description\`: короткий опис.
- \`href\`: якщо заданий, назва стає посиланням, а клікабельною стає вся картка.
- \`image\`: \`{ src, alt }\`; без неї показується заглушка.
- \`className\`.

**Варіанти й стани.**
- Default: назва \`text\`, мета \`accent\`, опис \`text-body\`, обкладинка \`placeholder\`.
- Hover (лише з \`href\`): назва стає \`accent\`.
- Focus (Tab, лише з \`href\`): контур \`accent\` навколо всієї картки з відступом.
- Кути обкладинки \`rounded-card\` (прямі). Пропорції обкладинки \`aspect-cover\`.
- Шрифти: назва \`font-display\` (\`text-about-lead\`), мета й опис \`font-body\` (\`text-lead\`, \`text-body\`).

**Токени.** \`text\`, \`text-body\`, \`accent\`, \`placeholder\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`text-lead\`, \`text-body\`, \`aspect-cover\`, \`rounded-card\`.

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
