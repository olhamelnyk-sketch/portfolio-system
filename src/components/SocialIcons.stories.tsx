import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { BehanceIcon, LinkedInIcon } from './SocialIcons';

type Args = ComponentProps<typeof LinkedInIcon> & { icon: 'linkedin' | 'behance' };

const meta: Meta<Args> = {
  title: 'Components/SocialIcons',
  component: LinkedInIcon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Значки соцмереж для блоку Contact: \`LinkedInIcon\` і \`BehanceIcon\`. Суцільні, кольору тексту.

**Параметри.**
- Обидва компоненти приймають атрибути \`<svg>\`: \`width\`, \`height\` (за замовчуванням 40), \`className\`.
- У Controls \`icon\` перемикає, який значок показати.

**Варіанти й стани.**
- Значок сам не інтерактивний і має \`aria-hidden\`. Клікабельним його робить посилання навколо: дай йому \`aria-label\` («LinkedIn», «Behance»).
- Колір \`currentColor\`: \`text\` за замовчуванням, \`hover:text-accent-hover\` на посиланні (у Contact іконки \`accent\`; при наведенні у світлій темі колір не міняється, зʼявляється тонка темна обводка \`text\` 1px з відступом 2px по колу, у темній темі колір стає \`accent-hover\`, як на кнопці).

**Токени.** \`text\`, \`accent\` (через клас на посиланні).

**Коли використовувати.** Для посилань на профілі в Contact і футері. Нову мережу додавай окремим іменованим компонентом у \`SocialIcons.tsx\`.

**Як брати в код.**
\`\`\`tsx
import { LinkedInIcon } from "@/components/SocialIcons";

<a href="https://linkedin.com/in/…" aria-label="LinkedIn" className="text-text hover:text-accent-hover">
  <LinkedInIcon />
</a>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    icon: { control: 'inline-radio', options: ['linkedin', 'behance'] },
    width: { control: { type: 'number', min: 16, max: 96, step: 8 } },
    height: { control: { type: 'number', min: 16, max: 96, step: 8 } },
  },
  args: { icon: 'linkedin', width: 40, height: 40 },
  render: ({ icon, ...props }) => (
    <div className="text-text">{icon === 'linkedin' ? <LinkedInIcon {...props} /> : <BehanceIcon {...props} />}</div>
  ),
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {};
