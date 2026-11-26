import { groupOf } from './roles.js'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** "2026-11-26" -> "26 Nov 2026" (or "26 Nov" without the year). Parsed by hand so time zones never shift the day. */
export function formatDate(iso, { year = true, weekday = false } = {}) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const day = weekday ? `${DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ` : ''
  return `${day}${d} ${MONTHS[m - 1]}${year ? ` ${y}` : ''}`
}

export const sentence = (s = '') => (s && !/[.!?…]$/.test(s) ? `${s}.` : s)

/** Newest first. Undated projects go last; ties go to the higher project number. */
export function sortProjects(list) {
  return [...list].sort((a, b) => {
    if (!a.date !== !b.date) return a.date ? -1 : 1
    if (a.date !== b.date) return a.date < b.date ? 1 : -1
    return (b.n ?? 0) - (a.n ?? 0)
  })
}

/** Projects matching a role group ("all" for every one) and a free-text query. */
export function filterProjects(list, { group = 'all', query = '' } = {}) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return list.filter((p) => {
    if (group !== 'all' && groupOf(p.role).id !== group) return false
    const hay = `${p.name} ${p.summary} ${p.role} ${p.stack}`.toLowerCase()
    return words.every((w) => hay.includes(w))
  })
}

/** The daily series grouped by day, newest day first: [{ date, items: [...] }]. */
export function byDay(list) {
  const days = new Map()
  for (const p of list.filter((x) => x.n != null && x.date)) {
    if (!days.has(p.date)) days.set(p.date, [])
    days.get(p.date).push(p)
  }
  return [...days.entries()]
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .map(([date, items]) => ({ date, items: items.sort((a, b) => a.n - b.n) }))
}

/** Short stack for the index: the first few items, cut at a sensible length. */
export function shortStack(stack = '', items = 4) {
  const parts = stack.replace(/\([^)]*\)/g, '').split(/,|·|:|;/).map((s) => s.trim()).filter(Boolean)
  return [...new Set(parts)].slice(0, items)
}
