// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AIStakeKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AIStakeKit/i);
    expect(titleElement).toBeInTheDocument();
});
