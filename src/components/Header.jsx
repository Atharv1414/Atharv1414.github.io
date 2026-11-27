import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'
import { formatDate } from '../lib/projects.js'

const NAV = [
  ['#work', 'Work', '01'],
  ['#projects', 'Index', '02'],
  ['#about', 'About', '03'],
  ['#contact', 'Contact', '04'],
]

function systemDark() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
}

/** Light or dark, starting from the saved choice (set in index.html) or the system setting. */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = typeof document !== 'undefined' ? document.documentElement.dataset.theme : undefined
    return saved || (systemDark() ? 'dark' : 'light')
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage blocked: the choice lasts for this visit only */
    }
  }
  return [theme, toggle]
}

export default function Header({ updated }) {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a className="header__brand" href="#top">
          <span className="header__mark" aria-hidden="true">AP</span>
          <span className="header__name">{profile.name}</span>
        </a>
        <nav aria-label="Sections" className="header__nav">
          <ul>
            {NAV.map(([href, label, n]) => (
              <li key={href}>
                <a href={href}><span className="header__n" aria-hidden="true">{n}</span>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="header__rev">Rev. {formatDate(updated)}</p>
        <button
          type="button"
          className="header__theme"
          onClick={toggle}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={dark ? 'Light theme' : 'Dark theme'}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  )
}
