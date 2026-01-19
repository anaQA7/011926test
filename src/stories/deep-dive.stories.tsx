import type { Meta, StoryObj } from '@storybook/react';
import { DeepDive } from '@/components/DeepDive';

const meta: Meta<typeof DeepDive> = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DeepDive>;

export const Default: Story = {
  args: {
    title: 'Welcome to DeepDive',
    description: 'This is a reusable container component with beautiful styling',
    variant: 'default',
    size: 'md',
    children: (
      <div className="space-y-2">
        <p className="text-gray-700">
          DeepDive components help organize content in an elegant way.
        </p>
        <button className="px-4 py-2 bg-[#E07A5F] text-white rounded-lg hover:bg-[#d16a4f] transition-colors">
          Learn More
        </button>
      </div>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6">
      <DeepDive
        title="Default Variant"
        description="Clean white background with subtle shadow"
        variant="default"
      >
        <p className="text-gray-700">Standard styling for general use cases</p>
      </DeepDive>
      
      <DeepDive
        title="Editorial Variant"
        description="Warm cream background matching the Airbnb design system"
        variant="editorial"
      >
        <p className="text-gray-700">Perfect for premium, editorial-style content</p>
      </DeepDive>
      
      <DeepDive
        title="Soft Variant"
        description="Gradient background with pronounced shadow"
        variant="soft"
      >
        <p className="text-gray-700">Adds depth and visual interest to content</p>
      </DeepDive>
    </div>
  ),
};

export const SizeVariations: Story = {
  render: () => (
    <div className="space-y-6">
      <DeepDive
        title="Small Size"
        description="Compact padding for dense layouts"
        size="sm"
        variant="editorial"
      >
        <p className="text-sm text-gray-700">Ideal for sidebars and tight spaces</p>
      </DeepDive>
      
      <DeepDive
        title="Medium Size"
        description="Default balanced spacing"
        size="md"
        variant="editorial"
      >
        <p className="text-gray-700">The go-to size for most use cases</p>
      </DeepDive>
      
      <DeepDive
        title="Large Size"
        description="Generous padding for hero sections"
        size="lg"
        variant="editorial"
      >
        <p className="text-lg text-gray-700">Makes a statement with spacious layout</p>
      </DeepDive>
    </div>
  ),
};

export const RichContent: Story = {
  args: {
    title: 'Luxury Beachfront Villa',
    description: 'Experience paradise in this stunning 4-bedroom oceanfront property',
    variant: 'editorial',
    size: 'lg',
    children: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/50 p-4 rounded-lg">
            <h4 className="font-semibold text-[#2D3142] mb-1">4 Bedrooms</h4>
            <p className="text-sm text-gray-600">Sleeps up to 8 guests</p>
          </div>
          <div className="bg-white/50 p-4 rounded-lg">
            <h4 className="font-semibold text-[#2D3142] mb-1">Ocean View</h4>
            <p className="text-sm text-gray-600">Private beach access</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-yellow-500">★★★★★</span>
          <span className="text-sm text-gray-600">4.9 (127 reviews)</span>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
          <div>
            <span className="text-2xl font-bold text-[#2D3142]">$450</span>
            <span className="text-gray-600"> / night</span>
          </div>
          <button className="px-6 py-3 bg-[#E07A5F] text-white rounded-lg hover:bg-[#d16a4f] transition-colors font-semibold">
            Book Now
          </button>
        </div>
      </div>
    ),
  },
};
