import { conditions, biteData, personalNote, disclaimer } from '../data/teeth'

export default function InfoSections() {
  return (
    <div className="info">
      <section className="info-card">
        <h2>Състояния на зъбите и венците</h2>
        <dl className="grid">
          {conditions.map(([term, meaning]) => (
            <div className="def" key={term}>
              <dt>{term}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="info-card">
        <h2>Челюст, уста и захапка</h2>
        <dl className="grid">
          {biteData.map(([term, meaning]) => (
            <div className="def" key={term}>
              <dt>{term}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="info-card quote-card">
        <h2>От личен опит</h2>
        <blockquote>{personalNote}</blockquote>
      </section>

      <p className="disclaimer">{disclaimer}</p>
    </div>
  )
}
