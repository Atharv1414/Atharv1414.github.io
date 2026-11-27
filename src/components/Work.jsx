import { featured, highlights } from '../data/featured.js'
import SectionHead from './SectionHead.jsx'

const pad = (n) => String(n).padStart(2, '0')

function Plate({ f, n }) {
  const img = <img src={f.image.src} width={f.image.w} height={f.image.h} alt={f.image.alt} loading="lazy" decoding="async" />
  return (
    <figure className="plate">
      <div className={`plate__frame${f.frame ? ' plate__frame--browser' : ' plate__frame--chart'}`}>
        {f.frame && (
          <div className="plate__bar" aria-hidden="true">
            <i /><i /><i />
            <span>{f.frame}</span>
          </div>
        )}
        {img}
      </div>
      <figcaption className="plate__caption">
        <span className="plate__fig">Fig. {pad(n)}</span>
        {f.caption}
      </figcaption>
    </figure>
  )
}

export default function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead n="01" label="Selected work" id="work-title" title="Built, tested and measured" aside={`${featured.length} case studies`}>
          Each case study says what the project does, what it found, and whether its data is real.
        </SectionHead>

        <ol className="cases">
          {featured.map((f, i) => (
            <li className={`case${i % 2 ? ' case--flip' : ''}`} key={f.id}>
              <Plate f={f} n={i + 1} />
              <div className="case__body">
                <p className="case__index">
                  <span>{pad(i + 1)}</span> / {pad(featured.length)}
                  <span className="case__kind">{f.kind}</span>
                </p>
                <h3 className="case__title">{f.title}</h3>
                <p className="case__text">{f.text}</p>

                <dl className="sheet">
                  {f.figure && (
                    <div className="sheet__row sheet__row--figure">
                      <dt>Result</dt>
                      <dd>
                        <span className="sheet__value">{f.figure.value}</span>
                        <span className="sheet__label">{f.figure.label}</span>
                      </dd>
                    </div>
                  )}
                  {f.result && (
                    <div className="sheet__row">
                      <dt>{f.figure ? 'Finding' : 'Result'}</dt>
                      <dd>{f.result}</dd>
                    </div>
                  )}
                  <div className="sheet__row">
                    <dt>Stack</dt>
                    <dd className="sheet__mono">{f.stack.join(' · ')}</dd>
                  </div>
                  <div className="sheet__row">
                    <dt>Data</dt>
                    <dd className="sheet__mono">{f.data}</dd>
                  </div>
                </dl>

                <p className="links">
                  {f.live && (
                    <a className="button button--solid" href={f.live} rel="noopener">
                      See it live<span className="sr"> ({f.title})</span> <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <a className={`button${f.live ? '' : ' button--solid'}`} href={f.code} rel="noopener">
                    Read the code<span className="sr"> ({f.title})</span> <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ol>

        <h3 className="minihead">Also measured</h3>
        <ul className="grid6">
          {highlights.map((h) => (
            <li className="cell" key={h.title}>
              <p className="cell__kind">{h.kind}</p>
              <p className="cell__figure">{h.figure}</p>
              <h4 className="cell__title">
                <a href={h.code} rel="noopener">{h.title}<span aria-hidden="true"> ↗</span></a>
              </h4>
              <p className="cell__text">{h.text}</p>
              {h.data && <p className="cell__data">{h.data}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
