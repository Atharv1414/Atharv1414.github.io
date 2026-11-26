import { useMemo } from 'react'
import { profile } from '../data/profile.js'
import { byDay, formatDate } from '../lib/projects.js'
import BuildLog from './BuildLog.jsx'

export default function Hero({ projects }) {
  const stats = useMemo(() => {
    const days = byDay(projects)
    const daily = days.reduce((n, d) => n + d.items.length, 0)
    const first = days.at(-1)?.date
    return [
      { value: projects.length, label: 'projects on GitHub' },
      { value: daily, label: first ? `built daily since ${formatDate(first, { year: false })}` : 'built in the daily series' },
      { value: projects.filter((p) => p.live).length, label: 'live websites' },
      { value: 5, label: 'languages: Python, SQL, JavaScript, C#, C++' },
    ]
  }, [projects])

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="eyebrow">{profile.title}</p>
          <h1 id="hero-title" className="hero__title">{profile.name}</h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <a className="button button--solid" href="#work">See my work</a>
            <a className="button" href={profile.links.github} rel="noopener">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <BuildLog projects={projects} />
      </div>
      <div className="wrap">
        <dl className="stats">
          {stats.map((s) => (
            <div className="stats__item" key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
