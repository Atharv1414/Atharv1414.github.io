import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'

const NAV = [
  ['#work', 'Work'],
  ['#projects', 'All projects'],
  ['#about', 'About'],
  ['#contact', 'Contact'],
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

export default function Header() {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a className="header__name" href="#top">
          <span className="header__mark" aria-hidden="true"><i /><i /><i /><i /></span>
          {profile.name}
        </a>
        <nav aria-label="Sections">
          <ul className="header__nav">
            {NAV.map(([href, label]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="header__theme"
          onClick={toggle}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={dark ? 'Light theme' : 'Dark theme'}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            {dark ? (
              <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
              </g>
            ) : (
              <path fill="currentColor" d="M20.2 14.6A8.5 8.5 0 0 1 9.4 3.8a8.5 8.5 0 1 0 10.8 10.8Z" />
            )}
          </svg>
        </button>
      </div>
    </header>
  )
}
