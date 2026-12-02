import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  BottomTabBar,
  Button,
  Chip,
  DoctorCard,
  HospitalCard,
  PriceTag,
  SegmentedTabs,
  TopBar,
} from './index';
import { demoDoctor, demoHospital } from './stories/fixtures';

describe('Button', () => {
  it('fires onClick and respects disabled', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Book Appointment</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Book Appointment' }));
    expect(onClick).toHaveBeenCalledOnce();

    rerender(
      <Button onClick={onClick} disabled>
        Book Appointment
      </Button>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Book Appointment' }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe('Chip', () => {
  it('exposes pressed state', () => {
    render(<Chip selected>Distance</Chip>);
    expect(screen.getByRole('button', { name: 'Distance' })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('SegmentedTabs', () => {
  function Harness() {
    const [v, setV] = useState<'a' | 'b'>('a');
    return (
      <SegmentedTabs
        value={v}
        onChange={setV}
        tabs={[
          { value: 'a', label: 'Overview' },
          { value: 'b', label: 'Doctors' },
        ]}
      />
    );
  }
  it('switches the selected tab', async () => {
    render(<Harness />);
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(screen.getByRole('tab', { name: 'Doctors' }));
    expect(screen.getByRole('tab', { name: 'Doctors' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('cards', () => {
  it('HospitalCard shows the cashless badge and INR-free metadata', () => {
    render(<HospitalCard hospital={demoHospital} />);
    expect(screen.getByText('Medanta – The Medicity')).toBeInTheDocument();
    expect(screen.getByText('Cashless Available')).toBeInTheDocument();
    expect(screen.getByText('(12.4K)')).toBeInTheDocument();
    expect(screen.getByText('2.3 km')).toBeInTheDocument();
  });

  it('DoctorCard collapses extra tags into +N', () => {
    render(<DoctorCard doctor={demoDoctor} />);
    expect(screen.getByText('+2')).toBeInTheDocument();
    expect(screen.getByText('Online')).toBeInTheDocument();
  });
});

describe('PriceTag', () => {
  it('shows INR price, struck MRP and discount', () => {
    render(<PriceTag price={189} mrp={239} />);
    expect(screen.getByText('₹189')).toBeInTheDocument();
    expect(screen.getByText('₹239')).toBeInTheDocument();
    expect(screen.getByText('20% OFF')).toBeInTheDocument();
  });
});

describe('navigation', () => {
  it('TopBar announces unread notifications', () => {
    render(<TopBar location="Gurugram, Haryana" hasUnread />);
    expect(screen.getByRole('button', { name: 'Notifications, unread' })).toBeInTheDocument();
  });

  it('BottomTabBar marks the active tab and uses localized labels', async () => {
    const onSelect = vi.fn();
    render(<BottomTabBar active="home" onSelect={onSelect} labels={{ home: 'होम' }} />);
    expect(screen.getByRole('button', { name: 'होम' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: 'Profile' }));
    expect(onSelect).toHaveBeenCalledWith('profile');
  });
});
