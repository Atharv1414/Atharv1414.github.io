import { useMemo, useState } from 'react'
import { byDay, formatDate } from '../lib/projects.js'
import { FAMILIES, familyOf } from '../lib/roles.js'

const SHOW_DAYS = 7

/** The daily series as a log: one row per day, one tile per project, coloured by role family. */
export default function BuildLog({ projects }) {
  const days = useMemo(() => byDay(projects), [projects])
  const recent = days.slice(0, SHOW_DAYS)
  const latest = recent[0]?.items.at(-1)
  const [active, setActive] = useState(null)
  const shown = active || latest
  const total = days.reduce((n, d) => n + d.items.length, 0)

  if (!latest) return null
  return (
    <figure className="log" aria-labelledby="log-title">
      <figcaption className="log__head">
        <span id="log-title" className="log__title">Build log</span>
        <span className="log__sub">
          {total} projects in {days.length} days
        </span>
      </figcaption>

      <ol className="log__days" onMouseLeave={() => setActive(null)}>
        {recent.map((d) => (
          <li className="log__day" key={d.date}>
            <span className="log__date">{formatDate(d.date, { year: false, weekday: true })}</span>
            <ul className="log__tiles">
              {d.items.map((p) => (
                <li key={p.id}>
                  <a
                    className={`log__tile log__tile--${familyOf(p.role)}`}
                    href={p.code}
                    rel="noopener"
                    aria-label={`${String(p.n).padStart(3, '0')}: ${p.name}, ${p.role}`}
                    aria-current={shown.id === p.id ? 'true' : undefined}
                    onMouseEnter={() => setActive(p)}
                    onFocus={() => setActive(p)}
                    onBlur={() => setActive(null)}
                  >
                    {String(p.n).padStart(3, '0')}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="log__detail" aria-hidden="true">
        <span className="log__detail-n">{active ? String(shown.n).padStart(3, '0') : 'Latest'}</span>
        <span className="log__detail-name">{shown.name}</span>
        <span className="log__detail-role">{shown.role}</span>
      </div>

      <ul className="log__legend" aria-label="Colour key">
        {FAMILIES.map((f) => (
          <li key={f.id}><i className={`log__swatch log__tile--${f.id}`} aria-hidden="true" />{f.label}</li>
        ))}
      </ul>
    </figure>
  )
}
