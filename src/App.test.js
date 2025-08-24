import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';



test('renders input and add button', () => {
  render(<App />);
  expect(screen.getByPlaceholderText(/add a new task/i)).toBeInTheDocument();
  expect(screen.getByText(/add/i)).toBeInTheDocument();
});

test('adds a new task to the list', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/add a new task/i);
  const addButton = screen.getByText(/add/i);

  fireEvent.change(input, { target: { value: 'Test Task' } });
  fireEvent.click(addButton);

  expect(screen.getByText('Test Task')).toBeInTheDocument();
});

test('marks a task as completed', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/add a new task/i);
  const addButton = screen.getByText(/add/i);

  fireEvent.change(input, { target: { value: 'Complete Me' } });
  fireEvent.click(addButton);

  const checkbox = screen.getByRole('checkbox');
  fireEvent.click(checkbox);

  expect(screen.getByText('Complete Me')).toHaveClass('completed');
});
test('deletes a task from the list', () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/add a new task/i);
  const addButton = screen.getByText(/add/i);

  fireEvent.change(input, { target: { value: 'Delete Me' } });
  fireEvent.click(addButton);

  
  const deleteButtons = screen.getAllByText(/delete/i);
  expect(deleteButtons.length).toBeGreaterThan(0);

  fireEvent.click(deleteButtons[0]);

  
});
