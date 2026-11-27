import { certifications, education, experience, principles, skills } from '../data/profile.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead n="03" label="About" id="about-title" title="How I work" />

        <ol className="principles">
          {principles.map((p, i) => (
            <li key={p.title}>
              <p className="principles__n">P{i + 1}</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>

        <div className="cv">
          <div>
            <h3 className="minihead">Experience</h3>
            <dl className="ledger">
              {experience.map((e) => (
                <div className="ledger__row" key={e.role + e.org}>
                  <dt>From {e.start}</dt>
                  <dd><strong>{e.role}</strong><span>{e.org}</span></dd>
                </div>
              ))}
            </dl>

            <h3 className="minihead">Education</h3>
            <dl className="ledger">
              {education.map((e) => (
                <div className="ledger__row" key={e.award}>
                  <dt>{e.award.startsWith('Master') ? 'MSc' : 'BTech'}</dt>
                  <dd><strong>{e.award}</strong><span>{e.org}</span></dd>
                </div>
              ))}
            </dl>

            <h3 className="minihead">Certifications</h3>
            <ul className="ledger ledger--list">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="minihead">Skills</h3>
            <dl className="ledger ledger--skills">
              {skills.map((s) => (
                <div className="ledger__row" key={s.group}>
                  <dt>{s.group}</dt>
                  <dd className="ledger__tags">
                    {s.items.map((i) => <span key={i}>{i}</span>)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
