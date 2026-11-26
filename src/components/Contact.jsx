import { profile } from '../data/profile.js'

export default function Contact() {
  const { github, projects, email, linkedin } = profile.links
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__inner">
        <p className="eyebrow"><span className="eyebrow__n">04</span> Contact</p>
        <h2 id="contact-title" className="contact__title">Let&rsquo;s talk.</h2>
        <p className="contact__text">{profile.looking}</p>
        <p className="links">
          {email && <a className="button button--solid" href={`mailto:${email}`}>Email me</a>}
          {linkedin && <a className="button" href={linkedin} rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>}
          <a className={`button${email ? '' : ' button--solid'}`} href={github} rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
          <a className="button" href={projects} rel="noopener">All the code <span aria-hidden="true">↗</span></a>
        </p>
      </div>
    </section>
  )
}
