import { useDeferredValue, useId, useMemo, useState } from 'react'
import { filterProjects, formatDate, sentence, shortStack, sortProjects } from '../lib/projects.js'
import { GROUPS, familyOf, groupOf } from '../lib/roles.js'
import SectionHead from './SectionHead.jsx'

const FIRST = 10

export default function ProjectIndex({ projects }) {
  const [group, setGroup] = useState('all')
  const [expanded, setExpanded] = useState(false)
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const searchId = useId()

  const sorted = useMemo(() => sortProjects(projects), [projects])
  const counts = useMemo(() => {
    const c = { all: projects.length }
    for (const p of projects) c[groupOf(p.role).id] = (c[groupOf(p.role).id] || 0) + 1
    return c
  }, [projects])
  const shown = useMemo(() => filterProjects(sorted, { group, query: deferred }), [sorted, group, deferred])

  const filtering = group !== 'all' || deferred.trim() !== ''
  const visible = filtering || expanded ? shown : shown.slice(0, FIRST)
  const filters = [{ id: 'all', label: 'All' }, ...GROUPS].filter((g) => counts[g.id])

  return (
    <section className="section section--tint" id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead n="02" label="Index" id="projects-title" title="Every project, newest first" aside={`${projects.length} entries`}>
          Each one has its own README, tests and sample data. Data is made up unless the project says otherwise.
        </SectionHead>

        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter by role">
            {filters.map((g) => (
              <button type="button" key={g.id} className="filter" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
                {g.label} <span className="filter__n">{counts[g.id]}</span>
              </button>
            ))}
          </div>
          <div className="search">
            <label htmlFor={searchId}>Search</label>
            <input
              id={searchId}
              type="search"
              placeholder="React, DuckDB, agents…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
        </div>

        <p className="index__count" role="status">
          Showing {visible.length} of {filtering ? `${shown.length} matching` : projects.length} projects
        </p>

        {shown.length === 0 ? (
          <p className="index__empty">
            No projects match.{' '}
            <button type="button" className="linklike" onClick={() => { setGroup('all'); setQuery('') }}>Clear the filters</button>
          </p>
        ) : (
          <table className="index">
            <caption className="sr">Projects, newest first</caption>
            <thead>
              <tr>
                <th scope="col">No.</th>
                <th scope="col">Added</th>
                <th scope="col">Project</th>
                <th scope="col">Role</th>
                <th scope="col"><span className="sr">Links</span></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((p) => (
                <tr className="row" key={p.id}>
                  <td className="row__n">
                    <i className={`row__dot tone--${familyOf(p.role)}`} aria-hidden="true" />
                    {p.n != null ? String(p.n).padStart(3, '0') : '—'}
                  </td>
                  <td className="row__date">{p.date && p.series !== 'portfolio' ? formatDate(p.date) : 'Earlier'}</td>
                  <td className="row__main">
                    <a className="row__title" href={p.code} rel="noopener">{p.name}</a>
                    <span className="row__summary">{sentence(p.summary)}</span>
                    <span className="row__stack">{shortStack(p.stack).join(' · ')}</span>
                  </td>
                  <td className="row__role">{p.role}</td>
                  <td className="row__links">
                    {p.live && <a href={p.live} rel="noopener">Live<span className="sr"> site for {p.name}</span></a>}
                    <a href={p.code} rel="noopener">Code<span className="sr"> for {p.name}</span></a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {visible.length < shown.length && (
          <p className="index__more">
            <button type="button" className="button" onClick={() => setExpanded(true)}>
              Show all {shown.length} projects
            </button>
          </p>
        )}
      </div>
    </section>
  )
}
