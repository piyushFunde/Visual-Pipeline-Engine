import '@testing-library/jest-dom/extend-expect';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import AuthPage from './AuthPage';
import * as authApi from '../services/authApi';

jest.mock('react-router-dom', () => ({
  useLocation: () => ({ pathname: globalThis.location.pathname, search: globalThis.location.search }),
  useNavigate: () => jest.fn(),
  Link: 'a',
}));

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ login: jest.fn() }),
}));

jest.mock('../services/authApi', () => ({
  register: jest.fn(),
  login: jest.fn(),
  getProviders: jest.fn(),
  googleLoginUrl: jest.fn(() => 'http://localhost:8081/oauth2/authorization/google'),
}));

describe('AuthPage authentication', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.history.replaceState({}, '', '/signup');
    authApi.getProviders.mockReturnValue(new Promise(() => {}));
  });

  test('shows the signup form with name, email, and password and registers the user', async () => {
    authApi.register.mockResolvedValue({ id: 1, name: 'Taylor User', email: 'taylor@example.com' });
    render(<AuthPage />);

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText('Password', { exact: true });

    expect(passwordInput).toBeVisible();
    expect(passwordInput).toBeEnabled();

    fireEvent.change(nameInput, { target: { value: 'Taylor User' } });
    fireEvent.change(emailInput, { target: { value: 'taylor@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'secure-password' } });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /sign up/i }));
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(authApi.register).toHaveBeenCalledWith({
        name: 'Taylor User',
        email: 'taylor@example.com',
        password: 'secure-password',
        marketingOptIn: true,
      });
    });

  });

  test('keeps login fields visible and shows server errors after failed login', async () => {
    window.history.replaceState({}, '', '/login');
    authApi.login.mockRejectedValue(new Error('Invalid email or password.'));
    render(<AuthPage />);

    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText('Password', { exact: true });

    fireEvent.change(emailInput, { target: { value: 'taylor@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'incorrect-password' } });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /log in/i }));
      await Promise.resolve();
    });

    const error = await screen.findByRole('alert');
    expect(error).toHaveTextContent('Invalid email or password.');
    expect(error).toBeVisible();
    expect(emailInput).toBeVisible();
    expect(emailInput).toHaveValue('taylor@example.com');
    expect(passwordInput).toBeVisible();
    expect(passwordInput).toHaveValue('incorrect-password');
  });

  test('does not show Microsoft sign-in', () => {
    window.history.replaceState({}, '', '/login');
    render(<AuthPage />);

    expect(screen.queryByRole('button', { name: /continue with microsoft/i })).not.toBeInTheDocument();
  });

  test('shows an accessible Google sign-in link when OAuth is enabled', async () => {
    authApi.getProviders.mockResolvedValue({ google: true });
    authApi.googleLoginUrl.mockReturnValue('http://localhost:8081/oauth2/authorization/google');
    render(<AuthPage />);

    const googleLink = await screen.findByRole('link', { name: /continue with google/i });
    expect(googleLink).toHaveAttribute('href', 'http://localhost:8081/oauth2/authorization/google');
  });

  test('shows an accessible error when Google sign-in returns an OAuth failure', () => {
    window.history.replaceState({}, '', '/login?oauthError=1');
    render(<AuthPage />);

    expect(screen.getByRole('alert')).toHaveTextContent('Google sign-in could not be completed.');
  });
});
