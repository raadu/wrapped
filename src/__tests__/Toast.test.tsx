import { describe, it, expect, afterEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toaster, toast } from 'react-hot-toast';
import { showToast } from '../components/Toast';

describe('showToast', () => {
  afterEach(() => {
    act(() => toast.remove());
  });

  it('shows the message as an error toast', async () => {
    render(<Toaster />);

    act(() => {
      showToast('Something broke', { type: 'error' });
    });

    const message = await screen.findByText('Something broke');
    expect(message.closest('.wrapped-toast')).toHaveClass('is-error');
  });

  it('defaults to a success toast and can be dismissed', async () => {
    render(<Toaster />);
    act(() => {
      showToast('Saved');
    });
    expect(
      (await screen.findByText('Saved')).closest('.wrapped-toast'),
    ).toHaveClass('is-success');

    await userEvent.click(screen.getByRole('button', { name: 'Dismiss' }));

    expect(
      (await screen.findByText('Saved')).closest('.wrapped-toast'),
    ).toHaveClass('is-leaving');
  });
});
