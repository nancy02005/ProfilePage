import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

const titles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
const form = () => screen.getByRole('form', { name: /task form/i })

describe('Task Manager', () => {
  it('renders the seeded tasks, stats and tab title', async () => {
    render(<App />)
    expect(titles()).toHaveLength(5)
    expect(screen.getByText('Showing 5 of 5 tasks')).toBeInTheDocument()
    await waitFor(() => expect(document.title).toBe('Task Manager (4 open)'))
  })

  it('shows validation errors after blur and on submit, then adds a valid task', async () => {
    const user = userEvent.setup()
    render(<App />)
    const f = within(form())

    await user.click(f.getByLabelText(/title/i))
    await user.tab()
    expect(f.getByText('Title is required.')).toBeInTheDocument()

    await user.click(f.getByRole('button', { name: /add task/i }))
    expect(f.getByText(/please fix 1 issue/i)).toBeInTheDocument()
    expect(f.getByLabelText(/title/i)).toHaveFocus()

    await user.type(f.getByLabelText(/title/i), 'Write unit tests')
    expect(f.queryByText('Title is required.')).not.toBeInTheDocument()
    await user.type(f.getByLabelText(/tags/i), 'Testing, QA')
    await user.click(f.getByRole('button', { name: /add task/i }))

    expect(titles()).toContain('Write unit tests')
    expect(screen.getByText('Showing 6 of 6 tasks')).toBeInTheDocument()
    expect(f.getByLabelText(/title/i)).toHaveValue('')
    const row = screen.getByText('Write unit tests').closest('li')
    expect(within(row).getByText('#testing')).toBeInTheDocument()
    expect(within(row).getByText('#qa')).toBeInTheDocument()
  })

  it('applies cross-field and conditional validation', async () => {
    const user = userEvent.setup()
    render(<App />)
    const f = within(form())

    await user.type(f.getByLabelText(/title/i), 'Ship release')
    await user.selectOptions(f.getByLabelText('Priority'), 'high')
    await user.click(f.getByRole('button', { name: /add task/i }))
    expect(f.getByText('High priority tasks need a due date.')).toBeInTheDocument()

    expect(f.queryByLabelText(/reminder email/i)).not.toBeInTheDocument()
    await user.click(f.getByLabelText(/email me a reminder/i))
    await user.type(f.getByLabelText(/reminder email/i), 'nope')
    await user.tab()
    expect(f.getByText('Enter a valid email address.')).toBeInTheDocument()
  })

  it('rejects a duplicate open title', async () => {
    const user = userEvent.setup()
    render(<App />)
    const f = within(form())
    await user.type(f.getByLabelText(/title/i), 'review pull requests')
    await user.tab()
    expect(f.getByText(/already exists/i)).toBeInTheDocument()
  })

  it('filters by status and by debounced search text', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.selectOptions(screen.getByLabelText('Status', { selector: '#filter-status' }), 'done')
    expect(titles()).toEqual(['Update onboarding docs'])

    await user.click(screen.getByRole('button', { name: /reset/i }))
    await user.type(screen.getByLabelText('Search'), 'login')
    await waitFor(() => expect(titles()).toEqual(['Fix login redirect bug']))
    expect(screen.getByText('Showing 1 of 5 tasks')).toBeInTheDocument()
  })

  it('shows an empty state when nothing matches', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.type(screen.getByLabelText('Search'), 'zzzzzz')
    expect(await screen.findByText(/no tasks match/i)).toBeInTheDocument()
  })

  it('sorts by title and toggles direction', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.selectOptions(screen.getByLabelText('Sort by'), 'title')
    expect(titles()[0]).toBe('Draft project proposal')

    await user.click(screen.getByRole('button', { name: /sort direction/i }))
    expect(titles()[0]).toBe('Update onboarding docs')
  })

  it('edits a task and saves changes without losing the form while typing', async () => {
    const user = userEvent.setup()
    render(<App />)

    const row = screen.getByText('Plan team offsite').closest('li')
    await user.click(within(row).getByRole('button', { name: /edit/i }))

    const f = within(form())
    expect(f.getByRole('heading', { name: /edit task/i })).toBeInTheDocument()
    const title = f.getByLabelText(/title/i)
    expect(title).toHaveValue('Plan team offsite')

    await user.clear(title)
    await user.type(title, 'Plan company offsite')
    await user.click(f.getByRole('button', { name: /save changes/i }))

    expect(titles()).toContain('Plan company offsite')
    expect(titles()).not.toContain('Plan team offsite')
    expect(f.getByRole('heading', { name: /new task/i })).toBeInTheDocument()
  })

  it('changes status, deletes a task and persists to localStorage', async () => {
    const user = userEvent.setup()
    render(<App />)

    const row = screen.getByText('Review pull requests').closest('li')
    await user.click(within(row).getByRole('checkbox'))
    await waitFor(() => expect(document.title).toBe('Task Manager (3 open)'))

    await user.click(within(row).getByRole('button', { name: /delete/i }))
    expect(titles()).not.toContain('Review pull requests')

    const saved = JSON.parse(window.localStorage.getItem('week10.tasks'))
    expect(saved).toHaveLength(4)
  })
})
