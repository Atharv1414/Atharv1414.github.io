import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App.jsx'
import data from '../src/data/projects.json'

beforeEach(() => {
  delete document.documentElement.dataset.theme
  localStorage.clear()
  window.matchMedia = vi.fn().mockReturnValue({ matches: false, addEventListener() {}, removeEventListener() {} })
})

describe('portfolio page', () => {
  it('shows the name and every section', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Atharv Patil' })).toBeInTheDocument()
    for (const name of [/Built, tested and measured/, /Every project/, /How I work/, /Let.s talk/]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
  })

  it('shows the ten newest projects, then every project once on request', async () => {
    const user = userEvent.setup()
    render(<App />)
    const total = data.projects.length
    const rows = () => document.querySelectorAll('.index .row')
    expect(rows()).toHaveLength(Math.min(10, total))
    expect(screen.getByRole('status')).toHaveTextContent(`Showing ${Math.min(10, total)} of ${total} projects`)
    await user.click(screen.getByRole('button', { name: `Show all ${total} projects` }))
    expect(rows()).toHaveLength(total)
    const ids = data.projects.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(screen.queryByRole('button', { name: /Show all/ })).not.toBeInTheDocument()
  })

  it('filters by role and by search, and can clear both', async () => {
    const user = userEvent.setup()
    render(<App />)
    const filters = screen.getByRole('group', { name: 'Filter by role' })
    await user.click(within(filters).getByRole('button', { name: /^BI/ }))
    expect(within(filters).getByRole('button', { name: /^BI/ })).toHaveAttribute('aria-pressed', 'true')
    const status = screen.getByRole('status')
    const bi = data.projects.filter((p) => p.role === 'BI Developer').length
    expect(status).toHaveTextContent(`Showing ${bi} of ${bi} matching projects`)

    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'zzzz-nothing')
    expect(await screen.findByText(/No projects match/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Clear the filters' }))
    expect(status).toHaveTextContent(`of ${data.projects.length} projects`)
  })

  it('build log tiles link to projects and describe them', () => {
    render(<App />)
    const log = screen.getByRole('figure', { name: 'Build log' })
    const tiles = within(log).getAllByRole('link')
    expect(tiles.length).toBeGreaterThan(0)
    for (const t of tiles) {
      expect(t).toHaveAttribute('href', expect.stringMatching(/^https:\/\/github\.com\/Atharv1414\//))
      expect(t).toHaveAccessibleName(/^\d{3}: .+, .+/)
    }
  })

  it('switches theme and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
  })

  it('only links to https pages or the GitHub site', () => {
    const { container } = render(<App />)
    for (const a of container.querySelectorAll('a[href]')) {
      expect(a.getAttribute('href')).toMatch(/^(#|https:\/\/(github\.com|atharv1414\.github\.io)\/|mailto:)/)
    }
  })

  it('shows no contact email until one is set', () => {
    render(<App />)
    expect(screen.queryByRole('link', { name: 'Email me' })).not.toBeInTheDocument()
  })
})
