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
**Що це.** Картка роботи в тонкій рамці з полями: обкладинка всередині рамки, обкладинка, під нею плашка кольору фону сторінки на всю ширину фото з типом проєкту ліворуч і командою праворуч, далі назва і короткий опис.

**Параметри.**
- \`title\`: назва роботи.
- \`meta\`: напис на плашці під фото, \`accent\` (наприклад, «Product design · 2024»), \`line\`, жирний, колір тексту \`text\`.
- \`metaEnd\`: праворуч на тій самій плашці (наприклад, «Team of 3»), \`text\`; якщо не вміщається, переходить під тип.
- \`description\`: короткий опис; над ним, під назвою, сірий розділювач \`line\` 1px.
- \`badge\`: плашка праворуч в одному ряду з назвою (наприклад, «Study project»); без рамки й фону, напис \`text-body\` великими літерами; якщо не вміщається, переходить під назву. На сайті з’являється сама, коли в CMS «Project type» = Study.
- \`href\`: якщо заданий, назва стає посиланням, клікабельною стає вся картка.
- \`image\`: \`{ src, alt }\`; без неї показується заглушка.
- \`className\`.

**Варіанти й стани.**
- Default: рамка \`line\` і легка тінь \`shadow-header\` (як у хедера; при наведенні на комп'ютері більша \`shadow-card-hover\`), фон \`header-bg\` (як у хедера; у темній темі трохи світліший, \`surface\`), назва \`text\`, плашка \`bg\` під фото: тип проєкту \`accent\` жирним, команда \`text\`, опис \`text-body\`, обкладинка \`placeholder\`.
- Телефон і планшет (до 1024px або сенсорний екран, з \`href\`): наведення немає, внизу картки завжди видно смугу «view project» (\`accent-tint\`, як плашка Junior, з написом \`text\` в обох темах) і стрілкою.
- Hover (комп'ютер, лише з \`href\`): обкладинка повільно наближається на 5%, а знизу виїжджає така сама смуга «view project» (0,5 с). Рамка й назва колір не міняють. З reduced motion обкладинка нерухома, а смуга з'являється без переходу.
- Focus (Tab, лише з \`href\`): контур \`accent\` навколо всієї картки з відступом.
- Кути \`rounded-card\` (прямі). Пропорції обкладинки \`aspect-cover\`.

**Токени.** \`line\`, \`shadow-header\`, \`header-bg\`, \`text\`, \`text-body\`, \`accent\`, \`placeholder\`, \`font-display\`, \`font-body\`, \`text-about-lead\`, \`text-body\`, \`text-small\`, \`aspect-cover\`, \`rounded-card\`.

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
    badge: { control: 'text', description: 'Порожнє: без плашки' },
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
    badge: 'Study project',
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full">
      <WorkCard {...args} href={args.href || undefined} badge={args.badge || undefined} />
    </div>
  ),
};
