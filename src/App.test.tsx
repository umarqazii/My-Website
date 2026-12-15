import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import Contact from './components/Contact';

test('shows the portfolio and filters work by platform', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: /mobile & web/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Amex KSA' })).toHaveAttribute('href', '#amex-ksa');
  expect(screen.getByRole('heading', { name: 'American Express Saudi Arabia' })).toHaveAttribute('id', 'amex-title');
  expect(screen.getByRole('heading', { name: 'Wareed Labs' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'WhatsYapp' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Google Play for Amex KSA' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'App Store for Amex KSA' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Web' }));
  expect(screen.getByRole('button', { name: 'Web' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('heading', { name: 'MyResale' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Klaimr' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Wareed Labs' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'WhatsYapp' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Amex KSA' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Mobile' }));
  expect(screen.getByRole('heading', { name: 'MyResale' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Wareed Labs' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Amex KSA' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Klaimr' })).not.toBeInTheDocument();
});

test('keeps contact details when submission fails and clears them after a successful retry', async () => {
  const originalFetch = global.fetch;
  const sendMessage = jest.fn()
    .mockResolvedValueOnce({ ok: false })
    .mockResolvedValueOnce({ ok: true });
  global.fetch = sendMessage;

  try {
    render(<Contact />);
    const name = screen.getByLabelText('Name');
    const email = screen.getByLabelText('Email');
    const message = screen.getByLabelText('Message');

    fireEvent.change(name, { target: { value: 'Portfolio visitor' } });
    fireEvent.change(email, { target: { value: 'visitor@example.com' } });
    fireEvent.change(message, { target: { value: 'Hello from the test suite.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

    expect(await screen.findByText(/couldn’t be sent/i)).toBeInTheDocument();
    expect(message).toHaveValue('Hello from the test suite.');
    expect(JSON.parse(sendMessage.mock.calls[0][1].body)).toEqual({
      name: 'Portfolio visitor',
      email: 'visitor@example.com',
      message: 'Hello from the test suite.',
    });

    fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
    expect(await screen.findByText(/your message was sent/i)).toBeInTheDocument();
    expect(message).toHaveValue('');
  } finally {
    global.fetch = originalFetch;
  }
});
