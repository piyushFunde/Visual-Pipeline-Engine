import '@testing-library/jest-dom/extend-expect';
import { render, screen } from '@testing-library/react';
import LegalPage from './LegalPage';

jest.mock('react-router-dom', () => ({
  Link: 'a',
}));

describe('LegalPage', () => {
  test.each([
    ['privacy', 'Privacy Policy'],
    ['terms', 'Terms of Service'],
  ])('renders the %s page with section navigation', (type, title) => {
    render(<LegalPage type={type} />);

    expect(screen.getByRole('heading', { name: title, level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: `${title} sections` })).toBeInTheDocument();
    expect(screen.getByText(type === 'privacy' ? 'Terms' : 'Privacy')).toBeInTheDocument();
  });
});
