import { profile } from '../data/profile.js'

export default function Contact() {
  const { github, projects, email, linkedin } = profile.links
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__inner">
        <p className="contact__label"><span>§ 04</span> Contact</p>
        <h2 id="contact-title" className="contact__title">
          Hiring for software, data or&nbsp;AI? <span>Let&rsquo;s talk.</span>
        </h2>
        <div className="contact__foot">
          <p className="contact__text">{profile.looking}</p>
          <p className="links">
            {email && <a className="button button--invert" href={`mailto:${email}`}>Email me</a>}
            {linkedin && <a className="button button--ghost" href={linkedin} rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>}
            <a className={`button ${email ? 'button--ghost' : 'button--invert'}`} href={github} rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
            <a className="button button--ghost" href={projects} rel="noopener">All the code <span aria-hidden="true">↗</span></a>
          </p>
        </div>
      </div>
    </section>
  )
}
