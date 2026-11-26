import { certifications, education, experience, principles, skills } from '../data/profile.js'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow"><span className="eyebrow__n">03</span> About</p>
          <h2 id="about-title" className="section__title">How I work</h2>
        </header>

        <ul className="principles">
          {principles.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>

        <div className="cv">
          <div className="cv__col">
            <h3 className="subhead">Experience</h3>
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.role + e.org}>
                  <p className="timeline__when">From {e.start}</p>
                  <p className="timeline__what">{e.role}</p>
                  <p className="timeline__where">{e.org}</p>
                </li>
              ))}
            </ol>

            <h3 className="subhead">Education</h3>
            <ol className="timeline">
              {education.map((e) => (
                <li key={e.award}>
                  <p className="timeline__what">{e.award}</p>
                  <p className="timeline__where">{e.org}</p>
                </li>
              ))}
            </ol>

            <h3 className="subhead">Certifications</h3>
            <ul className="plain">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>

          <div className="cv__col">
            <h3 className="subhead">Skills</h3>
            <dl className="skills">
              {skills.map((s) => (
                <div key={s.group} className="skills__group">
                  <dt>{s.group}</dt>
                  <dd>
                    <ul className="chips">
                      {s.items.map((i) => <li key={i}>{i}</li>)}
                    </ul>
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
