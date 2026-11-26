import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import ProjectIndex from './components/ProjectIndex.jsx'
import Work from './components/Work.jsx'
import data from './data/projects.json'
import { profile } from './data/profile.js'
import { formatDate } from './lib/projects.js'

export default function App({ projects = data.projects, updated = data.updated }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero projects={projects} />
        <Work />
        <ProjectIndex projects={projects} />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap footer__inner">
          <p>© {updated.slice(0, 4)} {profile.name}</p>
          <p>
            Built with React and SCSS, tested with Vitest and Playwright. The project list updates
            itself from GitHub every day; last updated {formatDate(updated)}.
          </p>
        </div>
      </footer>
    </>
  )
}
