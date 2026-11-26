import { featured, highlights } from '../data/featured.js'

function Links({ live, code, title }) {
  return (
    <p className="links">
      {live && (
        <a className="button button--solid" href={live} rel="noopener">
          See it live<span className="sr"> ({title})</span> <span aria-hidden="true">↗</span>
        </a>
      )}
      <a className="button" href={code} rel="noopener">
        Code<span className="sr"> ({title})</span> <span aria-hidden="true">↗</span>
      </a>
    </p>
  )
}

function Shot({ image, frame }) {
  const img = <img src={image.src} width={image.w} height={image.h} alt={image.alt} loading="lazy" decoding="async" />
  if (!frame) return <div className="shot shot--chart">{img}</div>
  return (
    <div className="shot shot--browser">
      <div className="shot__bar" aria-hidden="true">
        <i /><i /><i />
        <span>{frame}</span>
      </div>
      {img}
    </div>
  )
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow"><span className="eyebrow__n">01</span> Selected work</p>
          <h2 id="work-title" className="section__title">Things I have built, and what they found</h2>
        </header>

        <ol className="cases">
          {featured.map((f, i) => (
            <li className={`case${i % 2 ? ' case--flip' : ''}`} key={f.id}>
              <Shot image={f.image} frame={f.frame} />
              <div className="case__body">
                <p className="case__kind">
                  {f.kind}
                  {f.data && <span className="case__data">{f.data}</span>}
                </p>
                <h3 className="case__title">{f.title}</h3>
                <p className="case__text">{f.text}</p>
                {f.figure && (
                  <p className="figure">
                    <span className="figure__value">{f.figure.value}</span>
                    <span className="figure__label">{f.figure.label}</span>
                  </p>
                )}
                {f.result && <p className="case__result">{f.result}</p>}
                <ul className="chips" aria-label="Built with">
                  {f.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <Links live={f.live} code={f.code} title={f.title} />
              </div>
            </li>
          ))}
        </ol>

        <h3 className="subhead">More highlights</h3>
        <ul className="cards">
          {highlights.map((h) => (
            <li className="card" key={h.title}>
              <p className="case__kind">{h.kind}{h.data && <span className="case__data">{h.data}</span>}</p>
              <h4 className="card__title">
                <a href={h.code} rel="noopener">{h.title}<span aria-hidden="true"> ↗</span></a>
              </h4>
              {h.figure && <p className="card__figure">{h.figure}</p>}
              <p className="card__text">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
