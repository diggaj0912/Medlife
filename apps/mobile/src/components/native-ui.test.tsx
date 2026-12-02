import { fireEvent, render, screen } from '@testing-library/react-native';
import { Button, CategoryTile, Chip, EmptyState, StatusBadge } from '@medibyte/ui/native';
import { Text } from 'react-native';

describe('@medibyte/ui/native', () => {
  it('Button fires onPress and is inert when disabled', async () => {
    const onPress = jest.fn();
    const { rerender } = await render(<Button title="Book Appointment" onPress={onPress} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Book Appointment' }));
    expect(onPress).toHaveBeenCalledTimes(1);

    await rerender(<Button title="Book Appointment" onPress={onPress} disabled />);
    await fireEvent.press(screen.getByRole('button', { name: 'Book Appointment' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Chip exposes selected state for screen readers', async () => {
    await render(<Chip label="Cardiologist" selected />);
    expect(screen.getByRole('button', { name: 'Cardiologist' })).toBeSelected();
  });

  it('StatusBadge and CategoryTile render their labels', async () => {
    await render(
      <>
        <StatusBadge label="Cashless Available" />
        <CategoryTile label="Blood Bank" icon={<Text>🩸</Text>} />
      </>,
    );
    expect(screen.getByText('Cashless Available')).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Blood Bank' })).toBeOnTheScreen();
  });

  it('EmptyState shows title and description', async () => {
    await render(<EmptyState title="No bookings yet" description="Your appointments will appear here." />);
    expect(screen.getByText('No bookings yet')).toBeOnTheScreen();
    expect(screen.getByText('Your appointments will appear here.')).toBeOnTheScreen();
  });
});
