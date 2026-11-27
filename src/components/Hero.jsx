import { useMemo } from 'react'
import { profile } from '../data/profile.js'
import { byDay } from '../lib/projects.js'
import BuildLog from './BuildLog.jsx'

export default function Hero({ projects }) {
  const days = useMemo(() => byDay(projects), [projects])
  const daily = days.reduce((n, d) => n + d.items.length, 0)
  const live = projects.filter((p) => p.live).length

  const spec = [
    { k: 'Role', v: profile.title },
    { k: 'Education', v: profile.education },
    { k: 'Output', v: `${projects.length} projects, ${live} live websites` },
    { k: 'Status', v: profile.status, signal: true },
  ]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <p className="hero__kicker">
          <span>Portfolio</span>
          <span aria-hidden="true" className="hero__rule" />
          <span>Software · Data · AI</span>
        </p>

        <h1 id="hero-title" className="hero__name">{profile.name}</h1>

        <div className="hero__lede">
          <p className="hero__headline">{profile.headline}</p>
          <div className="hero__side">
            <p className="hero__intro">{profile.intro}</p>
            <p className="hero__actions">
              <a className="button button--solid" href="#work">See selected work</a>
              <a className="button" href={profile.links.github} rel="noopener">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </p>
          </div>
        </div>

        <dl className="spec">
          {spec.map((s) => (
            <div className="spec__cell" key={s.k}>
              <dt>{s.k}</dt>
              <dd>
                {s.signal && <span className="spec__signal" aria-hidden="true" />}
                {s.v}
              </dd>
            </div>
          ))}
        </dl>

        <BuildLog days={days} total={daily} />
      </div>
    </section>
  )
}
