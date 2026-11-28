// Builds src/data/projects.json from GitHub, so the site lists every project without hand edits.
//
// Sources:
//   - the two tables in the daily-projects README (daily rows and portfolio rows)
//   - a short list of standalone repositories (STANDALONE below)
//   - each project's own README, for a one-sentence summary
//
// If GitHub cannot be reached, the existing projects.json is kept and the script exits 0,
// so a build never fails because of the network.
import { readFile, writeFile } from 'node:fs/promises'

const OWNER = 'Atharv1414'
const RAW = `https://raw.githubusercontent.com/${OWNER}`
const OUT = new URL('../src/data/projects.json', import.meta.url)

// Standalone repositories. Where a project also has a folder in daily-projects,
// the standalone repository wins, because that is where further work happens.
const STANDALONE = [
  { slug: 'rowdelta', name: 'rowdelta', role: 'Data Engineer', stack: 'Python, DuckDB, SQL, GitHub Actions' },
  { slug: 'withyreach-hotel', name: 'Withyreach Hotel', role: 'Front-End Engineer', stack: 'React 19, JavaScript, SCSS', live: true },
  { slug: 'lantern-hall', name: 'Lantern Hall', role: 'Full-Stack Engineer', stack: 'React, FastAPI, MongoDB', live: true },
  { slug: 'ai-support-desk', name: 'Open Desk', role: 'AI Engineer', stack: 'React, Python, MySQL, RAG, LoRA', live: true },
  { slug: 'nyc-congestion-pricing-impact', name: 'NYC Congestion Pricing', role: 'Data Analyst', stack: 'Python, SQL, DuckDB' },
  { slug: 'ab-test-meta-analysis', name: 'A/B Test Study', role: 'Data Scientist', stack: 'Python, statistics' },
  { slug: 'retail-customer-value', name: 'Retail Customer Value', role: 'Data Scientist', stack: 'SQL, dbt, Python' },
  { slug: 'traffic-light-optimisation', name: 'Traffic Light Optimisation', role: 'AI Engineer', stack: 'Python, YOLOv8, OpenCV' },
  { slug: 'azure-handbook-rag', name: 'Azure Handbook RAG', role: 'AI Engineer', stack: 'Python, Azure AI Search, Azure AI Foundry' },
  { slug: 'warehouse-stock-reservation-api', name: 'Warehouse Stock API', role: 'Software Engineer', stack: 'C#, ASP.NET Core, EF Core' },
  { slug: 'factory-telemetry-historian', name: 'Factory Data Store', role: 'Data Engineer', stack: 'C++20, CMake, GoogleTest' },
  { slug: 'workout_buddy', name: 'Workout Buddy', role: 'Mobile Engineer', stack: 'Flutter, Dart, ML Kit' },
]

const DAILY_ROW = /^\|\s*(\d{3})\s*\|\s*(\d{4}-\d{2}-\d{2})\s*\|\s*\[(.+?)\]\((.+?)\/?\)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*$/
const PORTFOLIO_ROW = /^\|\s*\[(.+?)\]\((.+?)\/?\)\s*\|\s*(.+?)\s*\|\s*(.+?)\s*\|\s*$/

export const cleanName = (s) => s.replace(/^[^\p{L}\p{N}]+/u, '').trim()

/** Plain text from a line of Markdown: links become their text, emphasis and code marks go. */
export function plain(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** First sentence of the first prose paragraph of a README, at most `max` characters. */
export function summarise(readme, max = 190) {
  const para = []
  for (const line of readme.split('\n')) {
    const t = line.trim()
    const skip = !t || /^(#|!\[|\[!\[|<|>|\||```|-{3,}|={3,})/.test(t)
    if (skip) {
      if (para.length) break
      continue
    }
    para.push(t)
  }
  const text = plain(para.join(' '))
  if (!text) return ''
  const sentence = (text.match(/^.+?[.!?](?=\s+[A-Z(]|$)/) || [text])[0]
  if (sentence.length <= max) return sentence
  const cut = sentence.slice(0, max)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '')}…`
}

export function parseDailyReadme(md) {
  const daily = []
  const portfolio = []
  for (const line of md.split('\n')) {
    let m = line.match(DAILY_ROW)
    if (m) {
      const [, n, date, name, path, role, stack] = m
      daily.push({ n: Number(n), date, name: cleanName(name), path, role, stack })
      continue
    }
    m = line.match(PORTFOLIO_ROW)
    if (m && !m[1].startsWith('`')) {
      const [, name, path, role, stack] = m
      if (/^(project|language)$/i.test(name)) continue
      portfolio.push({ name: cleanName(name), path, role, stack })
    }
  }
  return { daily, portfolio }
}

async function get(url) {
  const headers = { 'user-agent': 'portfolio-sync' }
  if (process.env.GITHUB_TOKEN && url.includes('api.github.com')) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return url.includes('api.github.com') ? res.json() : res.text()
}

async function main() {
  const readme = await get(`${RAW}/daily-projects/main/README.md`)
  const { daily, portfolio } = parseDailyReadme(readme)
  if (daily.length === 0) throw new Error('no project rows found in the daily-projects README')

  const own = new Set(STANDALONE.map((s) => s.slug))
  const repos = await get(`https://api.github.com/users/${OWNER}/repos?per_page=100`)
  const repoBy = Object.fromEntries(repos.map((r) => [r.name, r]))

  const projects = []
  const add = async (p, readmeUrl) => {
    let summary = p.summary || ''
    if (!summary) {
      try {
        summary = summarise(await get(readmeUrl))
      } catch {
        summary = ''
      }
    }
    projects.push({ ...p, summary })
  }

  for (const d of daily) {
    if (own.has(d.path)) continue
    await add(
      { id: d.path, name: d.name, role: d.role, stack: d.stack, date: d.date, n: d.n, series: 'daily',
        code: `https://github.com/${OWNER}/daily-projects/tree/main/${d.path}` },
      `${RAW}/daily-projects/main/${d.path}/README.md`,
    )
  }
  for (const p of portfolio) {
    if (own.has(p.path)) continue
    await add(
      { id: p.path, name: p.name, role: p.role, stack: p.stack, date: null, series: 'portfolio',
        code: `https://github.com/${OWNER}/daily-projects/tree/main/${p.path}` },
      `${RAW}/daily-projects/main/${p.path}/README.md`,
    )
  }
  for (const s of STANDALONE) {
    const repo = repoBy[s.slug]
    if (!repo) continue
    const firstDaily = daily.find((d) => d.path === s.slug)
    await add({
      id: s.slug, name: s.name, role: s.role, stack: s.stack, series: 'standalone',
      date: firstDaily?.date ?? repo.created_at.slice(0, 10),
      n: firstDaily?.n,
      summary: repo.description || '',
      code: repo.html_url,
      live: s.live ? `https://${OWNER.toLowerCase()}.github.io/${s.slug}/` : null,
    })
  }

  const out = { updated: new Date().toISOString().slice(0, 10), projects }
  await writeFile(OUT, `${JSON.stringify(out, null, 2)}\n`)
  console.log(`projects.json: ${projects.length} projects (${daily.length} daily rows)`)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(async (err) => {
    const kept = await readFile(OUT, 'utf8').then(() => true, () => false)
    console.warn(`sync skipped: ${err.message}${kept ? ' (keeping the existing projects.json)' : ''}`)
    process.exit(kept ? 0 : 1)
  })
}
