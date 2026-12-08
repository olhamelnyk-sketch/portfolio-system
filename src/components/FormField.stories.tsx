import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FormField } from './FormField';

type Args = ComponentProps<typeof FormField> & { hasError: boolean; errorText: string };

const meta: Meta<Args> = {
  title: 'Components/FormField',
  component: FormField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Текстове поле з підписом над ним: пошта, ім'я, повідомлення у формі контакту. Підпис завжди над полем.

**Параметри.**
- \`label\`: текст підпису (обов'язковий, зв'язаний з полем через \`htmlFor\`).
- \`error\`: текст помилки. Якщо заданий, поле в стані помилки (\`aria-invalid\`, текст під полем зв'язаний через \`aria-describedby\`).
- \`disabled\`: вимкнене поле.
- \`defaultValue\` / \`value\`, \`placeholder\`, \`type\`, \`name\`, \`id\` та решта атрибутів \`<input>\`.

**Варіанти й стани.**
- Default: межа \`text-body\`, фон \`surface\`, кути \`rounded-card\` (прямі).
- Hover: межа стає \`text\`.
- Focus: контур \`accent\` з відступом від поля (видно при Tab і кліку).
- Заповнене: текст \`text\`. У Controls змініть \`defaultValue\`.
- Помилка: межа \`danger\`, під полем іконка й текст \`danger\`.
- Disabled: напівпрозоре, \`cursor-not-allowed\`, без наведення.
- Підпис: \`font-body\`, \`text-small\`, жирність 700, колір \`text\`, відступ до поля 8px.

**Токени.** \`surface\`, \`text\`, \`text-body\`, \`danger\`, \`accent\`, \`font-body\`, \`text-body\`, \`text-small\`, \`rounded-card\`.

**Коли використовувати.** Для будь-якого короткого текстового введення з підписом. Підпис не замінюй placeholder-ом. Помилку пиши так, щоб було зрозуміло, що виправити («Введіть пошту у форматі name@mail.com»). Для багаторядкового тексту це поле не підходить.

**Як брати в код.**
\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Email" name="email" type="email" />
<FormField label="Email" error="Введіть пошту у форматі name@mail.com" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    defaultValue: { control: 'text', description: 'Значення поля (стан «заповнене»)' },
    placeholder: { control: 'text' },
    hasError: { control: 'boolean', description: 'Показати помилку' },
    errorText: { control: 'text', description: 'Текст помилки' },
    disabled: { control: 'boolean' },
    error: { table: { disable: true } },
  },
  args: {
    label: 'Email',
    defaultValue: '',
    placeholder: 'name@mail.com',
    hasError: false,
    errorText: 'Введіть пошту у форматі name@mail.com',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<Args>;

export const Playground: Story = {
  render: ({ hasError, errorText, ...args }) => (
    <FormField key={String(args.defaultValue)} {...args} error={hasError ? errorText : undefined} />
  ),
};
