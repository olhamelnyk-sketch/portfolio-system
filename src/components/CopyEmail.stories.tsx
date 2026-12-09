import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CopyEmail } from './CopyEmail';

const meta = {
  title: 'Components/CopyEmail',
  component: CopyEmail,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Адреса пошти великим текстом з підкресленням і кнопкою копіювання в буфер обміну. Використовується в блоці Contact.

**Параметри.**
- \`email\`: адреса пошти.

**Варіанти й стани.**
- Default: адреса \`text\`, підкреслена, \`font-body\`, розмір \`text-email\`; кнопка з текстом «copy» і іконкою \`copy\` праворуч від нього (\`font-body\`, \`text-small\`, жирність 300), висота 40px, відступи 12px по боках, між текстом та іконкою 8px, рамка 1px \`text\`, кути \`rounded-card\`.
- Hover: адреса стає \`accent\`; рамка, іконка й текст кнопки \`accent\`, фон \`accent-tint\`. Спливаючої підказки немає: текст «copy» видно завжди.
- Скопійовано: іконка змінюється на \`check\`, а текст кнопки на «copied»; обидва лишаються 2 секунди; для скрінрідерів з'являється повідомлення «Email address copied».
- Focus (Tab): стандартний контур сайту \`accent\`.
- Адаптив: між адресою й кнопкою 24px; на телефоні (≤ 640px) адреса 20px, тож усе в один рядок; якщо місця все ж не вистачає (вужче 360px), кнопка переходить під адресу.
- Якщо буфер обміну недоступний, адреса лишається працювати як посилання \`mailto\`.

**Токени.** \`text\`, \`accent\`, \`accent-tint\`, \`font-body\`, \`text-email\`, \`text-small\`, \`rounded-card\`, \`Icon\` (\`copy\`, \`check\`).

**Коли використовувати.** Для головної контактної пошти. Для довгих списку контактів бери звичайні посилання.

**Як брати в код.**
\`\`\`tsx
import { CopyEmail } from "@/components/CopyEmail";

<CopyEmail email="name@mail.com" />
\`\`\`
`,
      },
    },
  },
  argTypes: { email: { control: 'text' } },
  args: { email: 'name@mail.com' },
} satisfies Meta<typeof CopyEmail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
