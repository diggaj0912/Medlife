import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Droplet, HeartHandshake, ListChecks, SlidersHorizontal } from 'lucide-react';
import { SearchBar, SegmentedTabs } from '../inputs';
import { BottomTabBar, StickyCTA, TopBar, type TabKey } from '../layout';
import { Button } from '../primitives';

const meta: Meta = { title: 'Core/Navigation & Inputs' };
export default meta;

export const Top: StoryObj = {
  render: () => <TopBar location="Gurugram, Haryana" hasUnread />,
};

export const Search: StoryObj = {
  render: () => (
    <div className="flex max-w-md flex-col gap-3">
      <SearchBar placeholder="Search for doctor, hospital, test, medicine…" onVoice={() => undefined} />
      <SearchBar
        placeholder="Hospital in Gurugram"
        trailing={
          <button type="button" aria-label="Filters" className="text-text-muted">
            <SlidersHorizontal className="size-4" />
          </button>
        }
      />
    </div>
  ),
};

function TabsDemo() {
  const [pill, setPill] = useState<'find' | 'donate' | 'requests'>('find');
  const [line, setLine] = useState<'overview' | 'doctors' | 'treatments' | 'reviews'>('overview');
  return (
    <div className="flex max-w-md flex-col gap-6">
      <SegmentedTabs
        ariaLabel="Blood bank"
        value={pill}
        onChange={setPill}
        tabs={[
          { value: 'find', label: 'Find Blood', icon: <Droplet className="size-4" /> },
          { value: 'donate', label: 'Donate', icon: <HeartHandshake className="size-4" /> },
          { value: 'requests', label: 'My Requests', icon: <ListChecks className="size-4" /> },
        ]}
      />
      <SegmentedTabs
        variant="underline"
        ariaLabel="Hospital"
        value={line}
        onChange={setLine}
        tabs={[
          { value: 'overview', label: 'Overview' },
          { value: 'doctors', label: 'Doctors' },
          { value: 'treatments', label: 'Treatments' },
          { value: 'reviews', label: 'Reviews' },
        ]}
      />
    </div>
  );
}

export const Tabs: StoryObj = { render: () => <TabsDemo /> };

function BottomDemo() {
  const [tab, setTab] = useState<TabKey>('home');
  return (
    <div className="max-w-md">
      <BottomTabBar active={tab} onSelect={setTab} />
    </div>
  );
}

export const BottomTabs: StoryObj = { render: () => <BottomDemo /> };

export const Sticky: StoryObj = {
  render: () => (
    <div className="max-w-md">
      <StickyCTA>
        <Button size="lg" block>
          Book Appointment
        </Button>
      </StickyCTA>
    </div>
  ),
};
