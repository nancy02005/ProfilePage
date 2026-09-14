import { afterEach, describe, it, expect } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import App from './App.jsx'

afterEach(() => {
  cleanup()
})

describe('Week 9 Component Library demo', () => {
  it('switches to the components page when Explore library is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    const exploreButton = screen.getByRole('button', { name: /explore library/i })
    await user.click(exploreButton)

    expect(screen.getByText(/component inventory/i)).toBeInTheDocument()
    expect(screen.getByText(/foundation kit/i)).toBeInTheDocument()
  })

  it('filters the component table rows using the search bar', async () => {
    const user = userEvent.setup()
    render(<App />)

    const searchBox = screen.getByRole('searchbox', { name: /search components/i })
    await user.type(searchBox, 'Button')

    expect(screen.getByRole('cell', { name: /button/i })).toBeInTheDocument()
    expect(screen.queryByRole('cell', { name: /card/i })).not.toBeInTheDocument()
  })
})
