// Role groups for the filters, and colour families for the build log.
export const GROUPS = [
  { id: 'software', label: 'Software', family: 'build', roles: ['Software Engineer', 'Front-End Engineer', 'Full-Stack Engineer', 'Mobile Engineer'] },
  { id: 'ai', label: 'AI', family: 'ai', roles: ['AI Engineer', 'Agentic AI Engineer'] },
  { id: 'data-engineering', label: 'Data engineering', family: 'data', roles: ['Data Engineer'] },
  { id: 'data-analysis', label: 'Data analysis', family: 'data', roles: ['Data Analyst', 'Data Scientist'] },
  { id: 'bi', label: 'BI', family: 'data', roles: ['BI Developer'] },
  { id: 'business', label: 'Business analysis', family: 'business', roles: ['Business Analyst'] },
]

export const FAMILIES = [
  { id: 'build', label: 'Software' },
  { id: 'data', label: 'Data' },
  { id: 'ai', label: 'AI' },
  { id: 'business', label: 'Business' },
]

/** The filter group for a role. Unknown roles are matched by keyword, so a new role still lands somewhere. */
export function groupOf(role = '') {
  const exact = GROUPS.find((g) => g.roles.includes(role))
  if (exact) return exact
  const r = role.toLowerCase()
  if (/\bai\b|machine learning|ml/.test(r)) return GROUPS[1]
  if (/business/.test(r)) return GROUPS[5]
  if (/\bbi\b|intelligence/.test(r)) return GROUPS[4]
  if (/analy|scien/.test(r)) return GROUPS[3]
  if (/data/.test(r)) return GROUPS[2]
  return GROUPS[0]
}

export const familyOf = (role) => groupOf(role).family
