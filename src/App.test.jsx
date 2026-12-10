import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import App from './App';

test('adds trimmed todos with the button and keyboard', async () => {
  const user = userEvent.setup();
  render(<App />);
  const input = screen.getByPlaceholderText('Todo Item');
  await user.type(input, '  Buy groceries  ');
  await user.click(screen.getByRole('button', { name: 'Enter' }));
  expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  expect(input).toHaveValue('');
  await user.type(input, 'Cook dinner{Enter}');
  expect(screen.getByText('Cook dinner')).toBeInTheDocument();
});

test('ignores empty todos', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByPlaceholderText('Todo Item'), '   {Enter}');
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
});

test('completes, filters, restores, and deletes todos', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.type(screen.getByPlaceholderText('Todo Item'), 'Buy groceries{Enter}Cook dinner{Enter}');
  const first = screen.getByText('Buy groceries').closest('.todo-item');
  await user.click(within(first).getByRole('checkbox'));
  await user.selectOptions(screen.getByRole('combobox'), 'Done');
  expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  expect(screen.queryByText('Cook dinner')).not.toBeInTheDocument();
  await user.selectOptions(screen.getByRole('combobox'), 'Incomplete');
  expect(screen.queryByText('Buy groceries')).not.toBeInTheDocument();
  expect(screen.getByText('Cook dinner')).toBeInTheDocument();
  await user.selectOptions(screen.getByRole('combobox'), 'Show All');
  await user.click(within(screen.getByText('Buy groceries').closest('.todo-item')).getByRole('checkbox'));
  expect(screen.getAllByRole('checkbox').every(box => !box.checked)).toBe(true);
  await user.click(within(screen.getByText('Cook dinner').closest('.todo-item')).getByText('Delete'));
  expect(screen.queryByText('Cook dinner')).not.toBeInTheDocument();
  expect(screen.getByText('Buy groceries')).toBeInTheDocument();
});
