// Everything personal on the site lives here, so it is easy to check and change in one place.
export const profile = {
  name: 'Atharv Patil',
  title: 'Software, Data and AI Engineer',
  headline: 'I build websites, data pipelines and AI tools, and I test every one.',
  intro:
    'Each project solves a real business problem, explains how it works, and is open about its limits. Most were built in a daily series: a new, tested project every day.',
  education: 'MSc, University of Exeter',
  status: 'Open to graduate and junior roles',
  looking:
    'I am looking for graduate and junior roles in software, data and AI engineering, and I am happy to relocate.',
  links: {
    github: 'https://github.com/Atharv1414',
    projects: 'https://github.com/Atharv1414/daily-projects',
    // Add these to show them in the contact section, for example 'you@example.com'.
    email: null,
    linkedin: null,
  },
}

export const experience = [
  { role: 'Business Consultant Intern', org: 'Blackmont Consulting', start: 'May 2025' },
  { role: 'Data Analyst', org: 'Living Things', start: 'Jan 2024' },
]

export const education = [
  { award: 'Master of Science', org: 'University of Exeter' },
  { award: 'Bachelor of Technology', org: 'Ramrao Adik Institute of Technology' },
]

export const certifications = [
  'Business Analytics, Harvard Business School Online',
  'Sustainable Business Strategy, Harvard Business School Online',
  'Google Analytics',
]

export const principles = [
  { title: 'Tested', text: 'Every project runs its automated tests on each push, in Python, C#, C++, SQL or JavaScript.' },
  { title: 'Explained', text: 'Each one has a README and an architecture write-up covering design choices, trade-offs and limits.' },
  { title: 'Honest', text: 'Projects say when data is made up, and say plainly when something has not run in a live cloud account.' },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'SQL', 'JavaScript', 'HTML', 'SCSS', 'C#', 'C++', 'R', 'Dart'] },
  { group: 'Websites and apps', items: ['React', 'Vite', 'FastAPI', 'Flask', 'ASP.NET Core', 'Flutter'] },
  { group: 'Data', items: ['pandas', 'NumPy', 'dbt', 'DuckDB', 'MySQL', 'MongoDB', 'SQLite', 'BigQuery'] },
  { group: 'BI and reporting', items: ['Power BI', 'Tableau', 'Plotly', 'Excel', 'KPI scorecards'] },
  { group: 'AI', items: ['AI agents', 'RAG', 'LLM fine-tuning', 'MLOps', 'scikit-learn', 'PyTorch', 'YOLOv8', 'Azure AI Search'] },
  { group: 'Delivery', items: ['Git', 'GitHub Actions', 'Docker', 'pytest', 'Vitest', 'Playwright', 'Agile', 'Google Cloud'] },
]
