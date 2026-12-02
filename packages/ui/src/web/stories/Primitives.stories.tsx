import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CalendarPlus, Navigation, SearchX, SlidersHorizontal, Video } from 'lucide-react';
import { Button, Chip, EmptyState, PriceTag, RatingRow, Skeleton, StatusBadge } from '../primitives';

const meta: Meta = { title: 'Core/Primitives' };
export default meta;

export const Buttons: StoryObj = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-3">
      <Button size="lg" block>
        Book Appointment
      </Button>
      <div className="flex gap-2">
        <Button variant="outline" block leadingIcon={<Navigation className="size-4" />}>
          Directions
        </Button>
        <Button variant="outline" block leadingIcon={<Video className="size-4" />}>
          Video Consult
        </Button>
      </div>
      <Button variant="soft">Next</Button>
      <Button variant="ghost" leadingIcon={<CalendarPlus className="size-4" />}>
        Add to calendar
      </Button>
      <Button variant="danger">Log Out</Button>
      <Button disabled>Disabled</Button>
      <Button size="sm">Explore Hospitals</Button>
    </div>
  ),
};

function ChipsDemo() {
  const options = ['Distance', 'Budget', 'Available today'];
  const [selected, setSelected] = useState<string[]>(['Distance']);
  const toggle = (o: string) =>
    setSelected((s) => (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]));
  return (
    <div className="flex flex-wrap gap-2">
      <Chip selected leadingIcon={<SlidersHorizontal className="size-3.5" />}>
        Filter
      </Chip>
      {options.map((o) => (
        <Chip key={o} selected={selected.includes(o)} onClick={() => toggle(o)}>
          {o}
        </Chip>
      ))}
    </div>
  );
}

export const Chips: StoryObj = { render: () => <ChipsDemo /> };

export const Badges: StoryObj = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <StatusBadge tone="success">Cashless Available</StatusBadge>
      <StatusBadge tone="success">Confirmed</StatusBadge>
      <StatusBadge tone="warning">Out for Delivery</StatusBadge>
      <StatusBadge tone="warning">O+ Limited (3 units)</StatusBadge>
      <StatusBadge tone="danger">Cancelled</StatusBadge>
      <StatusBadge tone="info">Sample Scheduled</StatusBadge>
      <StatusBadge tone="neutral">Offline</StatusBadge>
    </div>
  ),
};

export const RatingAndPrice: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-3">
      <RatingRow rating={4.5} reviewCount={12400} trailing="2.3 km" />
      <PriceTag price={189} mrp={239} />
      <PriceTag price={999} mrp={1499} />
      <PriceTag price={4200} />
    </div>
  ),
};

export const Loading: StoryObj = {
  render: () => (
    <div className="flex max-w-sm gap-3 rounded-card bg-card p-3">
      <Skeleton className="size-28" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </div>
  ),
};

export const Empty: StoryObj = {
  render: () => (
    <EmptyState
      icon={<SearchX className="size-12" />}
      title="No hospitals found"
      description="Try widening the distance or clearing a filter."
      action={<Button variant="outline">Clear filters</Button>}
    />
  ),
};
