import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import Header from '../Header'; // Adjust path as necessary

describe('Header Component', () => {
  // Mock the navigate function passed as a prop
  const mockNavigate = jest.fn();

  beforeEach(() => {
    render(<Header navigate={mockNavigate} />);
  });

  // Test 1: Check if the main heading is present
  test('Renders the restaurant name/logo text', () => {
    // Find the element containing the text 'Lemon 🍋'
    const logoElement = screen.getByRole('heading', { name: /lemon/i });
    expect(logoElement).toBeInTheDocument();
  });

  // Test 2: Check if all main navigation links are rendered
  test('Renders all navigation links (Home, Menu, About, Contact)', () => {
    // Find elements by their link text
    expect(screen.getByText(/Home/i)).toBeInTheDocument();
    expect(screen.getByText(/Menu/i)).toBeInTheDocument();
    expect(screen.getByText(/About/i)).toBeInTheDocument();
    expect(screen.getByText(/Contact/i)).toBeInTheDocument();
  });

  // Test 3: Check if clicking the "Book Now" button calls the navigate function correctly
  test('Clicking the "Book Now" button triggers navigation to "booking"', () => {
    const bookButton = screen.getByRole('button', { name: /Book Now/i });

    // Simulate user clicking the button
    fireEvent.click(bookButton);

    // Check if the mockNavigate function was called with the correct page name
    expect(mockNavigate).toHaveBeenCalledWith('booking');
  });

  // Test 4: Check if clicking the logo triggers navigation to "home"
  test('Clicking the logo area triggers navigation to "home"', () => {
    const logoArea = screen.getByText(/Lemon 🍋/i).closest('div');

    // Simulate user clicking the logo container
    fireEvent.click(logoArea);

    // Check if the mockNavigate function was called with 'home'
    expect(mockNavigate).toHaveBeenCalledWith('home');
  });
});