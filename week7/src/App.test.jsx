import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

async function addTodo(user, text, tags = '', options = {}) {
  const textInput = screen.getByLabelText('New task text');
  await user.type(textInput, text);
  if (tags) {
    const tagInput = screen.getByLabelText('New task tags');
    await user.type(tagInput, tags);
  }
  if (options.dueDate) {
    const dueDateInput = screen.getByLabelText('Due date');
    await user.clear(dueDateInput);
    await user.type(dueDateInput, options.dueDate);
  }
  if (options.priority) {
    const prioritySelect = screen.getByLabelText('Priority');
    await user.selectOptions(prioritySelect, options.priority);
  }
  await user.click(screen.getByRole('button', { name: 'Add' }));
}

describe('App', () => {
  it('renders empty state initially', () => {
    render(<App />);
    expect(screen.getByText(/nothing here/i)).toBeInTheDocument();
  });

  it('adds a todo and shows it in the list', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'Buy milk');
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByText((_, el) => el.className === 'stats__counts' && /1 total/.test(el.textContent))).toBeInTheDocument();
  });

  it('supports due dates, priorities, and high-priority sorting', async () => {
    const user = userEvent.setup();
    render(<App />);

    await addTodo(user, 'Write report', '', { dueDate: '2026-09-10', priority: 'high' });
    await addTodo(user, 'Call client', '', { dueDate: '2026-09-08', priority: 'low' });

    await user.selectOptions(screen.getByLabelText('Sort by'), 'priority');

    const listItems = screen.getAllByRole('listitem').map((item) => item.textContent);
    expect(listItems[0]).toContain('Write report');
    expect(listItems[1]).toContain('Call client');
    expect(screen.getByText('Write report')).toBeInTheDocument();
    expect(screen.getByText('Call client')).toBeInTheDocument();
  });

  it('adds a todo with tags and filters by that tag', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'Buy milk', 'home, errands');
    await addTodo(user, 'Finish report', 'work');

    expect(screen.getByText('Buy milk')).toBeInTheDocument();
    expect(screen.getByText('Finish report')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'work' }));
    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
    expect(screen.getByText('Finish report')).toBeInTheDocument();
  });

  it('toggles a todo complete and filters by status', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'Buy milk');
    const checkbox = screen.getByRole('checkbox', { name: /mark "buy milk"/i });
    await user.click(checkbox);

    await user.click(screen.getByRole('button', { name: 'Active (0)' }));
    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Completed (1)' }));
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  it('searches by text and clears the search affordance', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'Buy milk');
    await addTodo(user, 'Walk the dog');

    const searchInput = screen.getByLabelText('Search tasks');
    await user.type(searchInput, 'dog');
    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
    expect(screen.getByText('Walk the dog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(searchInput).toHaveValue('');
    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  it('shows live counts on status filters', async () => {
    const user = userEvent.setup();
    render(<App />);

    await addTodo(user, 'Buy milk');
    await addTodo(user, 'Walk the dog');
    await user.click(screen.getByRole('checkbox', { name: /mark "buy milk"/i }));

    expect(screen.getByRole('button', { name: 'All (2)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Active (1)' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Completed (1)' })).toBeInTheDocument();
  });

  it('removes a todo', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'Buy milk');
    await user.click(screen.getByRole('button', { name: /delete "buy milk"/i }));
    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
  });

  it('clears completed todos via Stats', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'Buy milk');
    await addTodo(user, 'Walk the dog');
    await user.click(screen.getByRole('checkbox', { name: /mark "buy milk"/i }));

    await user.click(screen.getByRole('button', { name: 'Clear done' }));
    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
    expect(screen.getByText('Walk the dog')).toBeInTheDocument();
  });

  it('toggles all todos complete then reopen via Stats', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'a');
    await addTodo(user, 'b');

    await user.click(screen.getByRole('button', { name: 'Complete all' }));
    expect(screen.getByText((_, el) => el.className === 'stats__counts' && /2 done/.test(el.textContent))).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reopen all' }));
    expect(screen.getByText((_, el) => el.className === 'stats__counts' && /2 active/.test(el.textContent))).toBeInTheDocument();
  });

  it('edits a todo via double click', async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTodo(user, 'Buy milk');
    await user.dblClick(screen.getByText('Buy milk'));
    const editInput = screen.getByDisplayValue('Buy milk');
    await user.clear(editInput);
    await user.type(editInput, 'Buy oat milk{Enter}');
    expect(screen.getByText('Buy oat milk')).toBeInTheDocument();
  });

  it('persists todos across remounts via localStorage', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await addTodo(user, 'Persisted task');
    // flush debounced save by unmounting (cleanup effect calls flush)
    unmount();

    render(<App />);
    expect(await screen.findByText('Persisted task')).toBeInTheDocument();
  });

  it('does not show the tag filter row when no tags exist', () => {
    render(<App />);
    expect(screen.queryByLabelText('Filter by tag')).not.toBeInTheDocument();
  });
});
