import { describe, expect, it } from 'vitest'
import { cleanName, parseDailyReadme, plain, summarise } from '../scripts/sync-projects.mjs'
import { byDay, filterProjects, formatDate, sentence, shortStack, sortProjects } from '../src/lib/projects.js'
import { familyOf, groupOf } from '../src/lib/roles.js'

const README = `
| # | Date | Project | Role focus | Stack |
|---|---|---|---|---|
| 001 | 2026-11-20 | [💸 Expense Tracker](expense-tracker-cli/) | Software Engineer | Python, SQLite (migrations), pytest |
| 021 | 2026-11-26 | [🚚 Last-Mile Delivery BI](last-mile-delivery-bi/) | BI Developer | Python, DuckDB |

| Project | Role focus | Stack |
|---|---|---|
| [📝 Candid Blog](candid-blog/) | Software Engineer | Flask, SQLite FTS5 |

| Language | Build and test | Structure |
|---|---|---|
| Python | \`pip install\` | \`src/\` |
`

describe('sync script', () => {
  it('reads daily rows and portfolio rows, and ignores other tables', () => {
    const { daily, portfolio } = parseDailyReadme(README)
    expect(daily).toEqual([
      { n: 1, date: '2026-11-20', name: 'Expense Tracker', path: 'expense-tracker-cli', role: 'Software Engineer', stack: 'Python, SQLite (migrations), pytest' },
      { n: 21, date: '2026-11-26', name: 'Last-Mile Delivery BI', path: 'last-mile-delivery-bi', role: 'BI Developer', stack: 'Python, DuckDB' },
    ])
    expect(portfolio).toEqual([{ name: 'Candid Blog', path: 'candid-blog', role: 'Software Engineer', stack: 'Flask, SQLite FTS5' }])
  })

  it('strips leading emoji from names', () => {
    expect(cleanName('🇫🇷 French Lingo')).toBe('French Lingo')
    expect(cleanName('⚖️ Law Firm')).toBe('Law Firm')
  })

  it('turns Markdown into plain text', () => {
    expect(plain('A **bold** [link](https://x.y) and `code` ![img](a.png)')).toBe('A bold link and code')
  })

  it('takes the first sentence of the first prose paragraph', () => {
    const md = '# Title\n\n[![CI](x)](y)\n\nAn app for **Kestrel Parcels**, a carrier. It has six depots.\nMore text.\n\n## Next'
    expect(summarise(md)).toBe('An app for Kestrel Parcels, a carrier.')
  })

  it('cuts long sentences at a word boundary', () => {
    const s = summarise(`${'word '.repeat(80)}end.`, 40)
    expect(s.length).toBeLessThanOrEqual(41)
    expect(s.endsWith('…')).toBe(true)
  })
})

const P = [
  { id: 'a', name: 'Alpha', role: 'Data Engineer', stack: 'Python, DuckDB', summary: 'Pipeline', date: '2026-11-21', n: 3 },
  { id: 'b', name: 'Bravo', role: 'Front-End Engineer', stack: 'React', summary: 'Website', date: '2026-11-26', n: 18 },
  { id: 'c', name: 'Charlie', role: 'BI Developer', stack: 'DuckDB', summary: 'Dashboard', date: '2026-11-26', n: 21 },
  { id: 'd', name: 'Delta', role: 'Software Engineer', stack: 'Flask', summary: 'Blog', date: null },
  { id: 'e', name: 'Echo', role: 'AI Engineer', stack: 'Python', summary: 'Agent', date: '2026-11-24' },
]

describe('project helpers', () => {
  it('sorts newest first, by number within a day, undated last', () => {
    expect(sortProjects(P).map((p) => p.id)).toEqual(['c', 'b', 'e', 'a', 'd'])
  })

  it('filters by role group and by every word of the query', () => {
    expect(filterProjects(P, { group: 'software' }).map((p) => p.id)).toEqual(['b', 'd'])
    expect(filterProjects(P, { query: 'duckdb python' }).map((p) => p.id)).toEqual(['a'])
    expect(filterProjects(P, { group: 'bi', query: 'react' })).toEqual([])
  })

  it('groups numbered projects by day, newest day first', () => {
    expect(byDay(P).map((d) => [d.date, d.items.map((p) => p.n)])).toEqual([
      ['2026-11-26', [18, 21]],
      ['2026-11-21', [3]],
    ])
  })

  it('formats dates without time zone drift', () => {
    expect(formatDate('2026-11-26')).toBe('26 Nov 2026')
    expect(formatDate('2026-11-26', { year: false, weekday: true })).toBe('Thu 26 Nov')
    expect(formatDate(null)).toBe('')
  })

  it('ends summaries with a full stop only when needed', () => {
    expect(sentence('Hello')).toBe('Hello.')
    expect(sentence('Why?')).toBe('Why?')
  })

  it('shortens a stack, ignoring commas inside brackets', () => {
    expect(shortStack('Python, DuckDB (SCD2, ASOF joins), PyArrow/Parquet, Pydantic, DAG runner')).toEqual([
      'Python', 'DuckDB', 'PyArrow/Parquet', 'Pydantic',
    ])
    expect(shortStack('C++20, CMake, GoogleTest: WAL crash recovery', 3)).toEqual(['C++20', 'CMake', 'GoogleTest'])
  })
})

describe('roles', () => {
  it('maps known and unknown roles to a group', () => {
    expect(groupOf('Agentic AI Engineer').id).toBe('ai')
    expect(groupOf('Machine Learning Engineer').id).toBe('ai')
    expect(groupOf('Analytics Engineer').id).toBe('data-analysis')
    expect(groupOf('Platform Engineer').id).toBe('software')
    expect(familyOf('BI Developer')).toBe('data')
  })
})
