import { useLayoutEffect, useRef, useState } from 'react'
import { formatDate } from '../lib/projects.js'
import { FAMILIES, familyOf } from '../lib/roles.js'

const SHOW_DAYS = 14
const num = (n) => String(n).padStart(3, '0')

/** The daily series as a chart: one column per day, one tile per project, coloured by role family. */
export default function BuildLog({ days, total }) {
  const recent = days.slice(0, SHOW_DAYS).reverse()
  const latest = days[0]?.items.at(-1)
  const [active, setActive] = useState(null)
  const scroller = useRef(null)
  const shown = active || latest
  const tallest = Math.max(1, ...recent.map((d) => d.items.length))

  // Newest day sits on the right; start scrolled there when the log is wider than the screen.
  useLayoutEffect(() => {
    const el = scroller.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [])

  if (!latest) return null
  return (
    <figure className="log" aria-labelledby="log-title">
      <figcaption className="log__head">
        <span className="log__fig">Fig. 00</span>
        <span id="log-title" className="log__title">Build log</span>
        <span className="log__sub">
          {total} tested projects in {days.length} days, one or more every day
        </span>
      </figcaption>

      <div className="log__body">
        <div className="log__scroll" ref={scroller}>
          <ol
            className="log__days"
            style={{ '--days': recent.length, '--rows': tallest }}
            onMouseLeave={() => setActive(null)}
          >
            {recent.map((d, di) => (
              <li className="log__day" key={d.date}>
                <ul className="log__tiles">
                  {d.items.map((p, i) => (
                    <li key={p.id} style={{ '--i': di * 2 + i }}>
                      <a
                        className={`log__tile tone--${familyOf(p.role)}`}
                        href={p.code}
                        rel="noopener"
                        aria-label={`${num(p.n)}: ${p.name}, ${p.role}`}
                        aria-current={shown.id === p.id ? 'true' : undefined}
                        onMouseEnter={() => setActive(p)}
                        onFocus={() => setActive(p)}
                        onBlur={() => setActive(null)}
                      >
                        {num(p.n)}
                      </a>
                    </li>
                  ))}
                </ul>
                <span className="log__date">
                  <span>{formatDate(d.date, { year: false, weekday: true }).split(' ')[0]}</span>
                  {formatDate(d.date, { year: false })}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="log__readout" aria-hidden="true">
          <p className="log__readout-label">{active ? 'Selected' : 'Latest'}</p>
          <p className="log__readout-n">{num(shown.n)}</p>
          <p className="log__readout-name">{shown.name}</p>
          <p className="log__readout-role">
            <i className={`log__swatch tone--${familyOf(shown.role)}`} />
            {shown.role} · {formatDate(shown.date, { year: false })}
          </p>
          <ul className="log__legend" aria-label="Colour key">
            {FAMILIES.map((f) => (
              <li key={f.id}><i className={`log__swatch tone--${f.id}`} />{f.label}</li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  )
}
