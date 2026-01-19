import type { Meta, StoryObj } from '@storybook/react';
import { Test } from '@/components/Test';

const meta: Meta<typeof Test> = {
  title: 'Components/Test',
  component: Test,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: { type: 'text' },
      description: 'Content to be rendered inside the Test component',
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes to apply to the component',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Test>;

export const Default: Story = {
  args: {
    children: 'This is test content',
  },
};

export const WithMultipleElements: Story = {
  render: () => (
    <Test>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 1
      </h1>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 2
      </h1>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px] text-black">
        Header 3
      </h1>
    </Test>
  ),
};

export const WithCustomStyling: Story = {
  args: {
    children: 'Styled content',
    className: 'p-4 bg-gray-100 border rounded-md',
  },
};
